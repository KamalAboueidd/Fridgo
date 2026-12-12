import { callGemini, fetchMealDbImage, fetchMealDbRecipesByIngredients, getGeminiApiKey } from './_gemini.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  try {
    const {
      mealTime = 'lunch',
      setting = 'home',
      mood = 'balanced',
      note = '',
      available_ingredients = [],
      language = 'en',
    } = req.body || {};

    if (!getGeminiApiKey()) {
      const fallbackMeals = await fetchMealDbRecipesByIngredients(available_ingredients);
      const mapped = fallbackMeals.slice(0, 3).map((m, i) => ({
        ...m,
        reason: language === 'ar'
          ? 'خيار عملي متوازن ومناسب لوقتك ومزاجك الحالي.'
          : 'A balanced, practical pick suited for your current meal time.',
        protein: `${22 + i * 5}g`,
        carbs: `${32 + i * 6}g`,
        fat: `${12 + i * 3}g`,
        settingLabel: setting === 'eating_out'
          ? (language === 'ar' ? 'أكل بره' : 'Eating Out')
          : (language === 'ar' ? 'في البيت' : 'At Home'),
      }));
      return res.status(200).json({ success: true, source: 'themealdb', recommendations: mapped });
    }

    const langInstruction = language === 'ar'
      ? 'Write title, reason, description, prepTime, calories, settingLabel, and steps in natural, clear Arabic. Keep imageQuery in simple English (1-3 words, e.g., "grilled chicken salad", "avocado toast", "salmon bowl").'
      : 'Write everything in clean, natural English.';

    const fridgeContext = setting === 'home' && available_ingredients.length > 0
      ? `Prioritize using these available fridge ingredients when practical: ${available_ingredients.join(', ')}.`
      : setting === 'eating_out'
        ? 'The user is eating out or ordering food. Recommend realistic restaurant/cafe dishes they can easily order.'
        : 'The user wants something very fast (under 15 minutes) with minimal effort.';

    const prompt = `You are a nutritionist and culinary advisor. Recommend 3 distinct, realistic meals tailored to the user's exact context:
- Meal time: ${mealTime}
- Setting: ${setting}
- Mood / Goal: ${mood}
- User's current activity or craving: ${note.trim() || 'Not specified'}
- ${fridgeContext}

${langInstruction}

Return strict JSON with this exact shape:
{
  "recommendations": [
    {
      "title": "Meal Name",
      "reason": "1-2 sentences explaining why this meal fits their meal time, mood, and activity.",
      "description": "Short appetizing overview of the dish.",
      "calories": "380 kcal",
      "protein": "28g",
      "carbs": "34g",
      "fat": "14g",
      "prepTime": "15 mins",
      "settingLabel": "At Home",
      "imageQuery": "grilled chicken bowl",
      "matchedIngredients": ["Ingredient 1", "Ingredient 2"],
      "otherIngredients": ["Ingredient 3"],
      "steps": ["Step 1...", "Step 2...", "Step 3..."]
    }
  ]
}`;

    const rawText = await callGemini({
      responseMimeType: 'application/json',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
    });

    const cleanedJson = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
    const parsed = JSON.parse(cleanedJson);
    const rawList = (parsed?.recommendations || []).slice(0, 3);

    const recommendations = await Promise.all(
      rawList.map(async (item, idx) => {
        const image = await fetchMealDbImage(item.imageQuery || item.title, idx);
        return {
          id: `rec_ctx_${Date.now()}_${idx}`,
          title: item.title || `Meal ${idx + 1}`,
          reason: item.reason || '',
          description: item.description || '',
          calories: item.calories || '350 kcal',
          protein: item.protein || '20g',
          carbs: item.carbs || '35g',
          fat: item.fat || '12g',
          prepTime: item.prepTime || '15 mins',
          settingLabel: item.settingLabel || (setting === 'eating_out' ? 'Eating Out' : 'At Home'),
          image,
          matchedIngredients: Array.isArray(item.matchedIngredients) ? item.matchedIngredients : [],
          otherIngredients: Array.isArray(item.otherIngredients) ? item.otherIngredients : [],
          steps: Array.isArray(item.steps) && item.steps.length > 0
            ? item.steps
            : ['Prepare fresh ingredients.', 'Cook or assemble to taste.', 'Serve immediately.'],
        };
      })
    );

    return res.status(200).json({ success: true, source: 'gemini', recommendations });
  } catch (err) {
    // Fallback to live TheMealDB so the user never sees a broken screen
    try {
      const { setting = 'home', available_ingredients = [], language = 'en' } = req.body || {};
      const fallbackMeals = await fetchMealDbRecipesByIngredients(available_ingredients);
      const mapped = fallbackMeals.slice(0, 3).map((m, i) => ({
        ...m,
        reason: language === 'ar'
          ? 'خيار عملي متوازن ومناسب لوقتك ومزاجك الحالي.'
          : 'A balanced, practical pick suited for your current meal time.',
        protein: `${22 + i * 5}g`,
        carbs: `${32 + i * 6}g`,
        fat: `${12 + i * 3}g`,
        settingLabel: setting === 'eating_out'
          ? (language === 'ar' ? 'أكل بره' : 'Eating Out')
          : (language === 'ar' ? 'في البيت' : 'At Home'),
      }));
      if (mapped.length > 0) {
        return res.status(200).json({ success: true, source: 'themealdb', recommendations: mapped });
      }
    } catch {
      // Ignore fallback error
    }
    return res.status(500).json({
      success: false,
      error: err.message || 'Failed to generate recommendations',
    });
  }
}

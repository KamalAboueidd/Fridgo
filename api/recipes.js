import { callGemini, fetchMealDbImage, fetchMealDbRecipesByIngredients, getGeminiApiKey } from './_gemini.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  try {
    const { ingredients = [], language = 'en' } = req.body || {};

    if (!Array.isArray(ingredients) || ingredients.length === 0) {
      return res.status(400).json({ success: false, error: 'Ingredients list is required' });
    }

    // If no Gemini key is configured yet, still return real live recipes from TheMealDB
    if (!getGeminiApiKey()) {
      const mealDbRecipes = await fetchMealDbRecipesByIngredients(ingredients);
      if (mealDbRecipes.length > 0) {
        return res.status(200).json({ success: true, source: 'themealdb', recipes: mealDbRecipes });
      }
      return res.status(503).json({ success: false, error: 'MISSING_GEMINI_API_KEY' });
    }

    const langInstruction = language === 'ar'
      ? 'Write title, description, prepTime, difficulty, and steps in natural Arabic, but keep imageQuery in simple English (1-3 words).'
      : 'Write everything in clean, appetizing English.';

    const prompt = `You are a professional chef. Based on these available fridge ingredients: ${ingredients.join(', ')}.
Generate 4 practical, delicious recipes that maximize using the available ingredients.
${langInstruction}

Return strict JSON with this exact shape:
{
  "recipes": [
    {
      "title": "Dish Title",
      "description": "1-2 sentence appetizing description",
      "matchPercent": 94,
      "prepTime": "15 mins",
      "difficulty": "Easy",
      "calories": "340 kcal",
      "imageQuery": "spinach frittata",
      "matchedIngredients": ["Organic Eggs", "Baby Spinach"],
      "otherIngredients": ["Olive Oil", "Salt"],
      "steps": ["Step 1...", "Step 2...", "Step 3...", "Step 4..."]
    }
  ]
}`;

    const rawText = await callGemini({
      responseMimeType: 'application/json',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
    });

    const parsed = JSON.parse(rawText);
    const rawRecipes = (parsed?.recipes || []).slice(0, 4);

    const recipes = await Promise.all(
      rawRecipes.map(async (r, idx) => {
        const image = await fetchMealDbImage(r.imageQuery || r.title, idx);
        return {
          id: `rec_${Date.now()}_${idx}`,
          title: r.title || `Recipe ${idx + 1}`,
          description: r.description || '',
          matchPercent: typeof r.matchPercent === 'number' ? Math.min(100, Math.max(60, Math.round(r.matchPercent))) : 90,
          matchCount: (r.matchedIngredients || []).length || 2,
          prepTime: r.prepTime || '15 mins',
          difficulty: r.difficulty || 'Easy',
          calories: r.calories || '320 kcal',
          image,
          matchedIngredients: r.matchedIngredients || [],
          otherIngredients: r.otherIngredients || [],
          steps: r.steps || ['Prepare ingredients and cook until done.'],
        };
      })
    );

    return res.status(200).json({ success: true, source: 'gemini', recipes });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message || 'Failed to generate recipes',
    });
  }
}

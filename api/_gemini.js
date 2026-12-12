function getCleanModel() {
  const raw = (process.env.GEMINI_MODEL || '')
    .trim()
    .replace(/^['"]|['"]$/g, '')
    .replace(/^GEMINI_MODEL=/i, '')
    .replace(/^models\//i, '')
    .trim();
  return /^gemini-[a-zA-Z0-9._-]+$/.test(raw) ? raw : 'gemini-3.5-flash-lite';
}

export function getGeminiApiKey() {
  return (process.env.GEMINI_API_KEY || '')
    .trim()
    .replace(/^['"]|['"]$/g, '')
    .replace(/^GEMINI_API_KEY=/i, '')
    .trim();
}

export async function callGemini({ contents, systemInstruction, responseMimeType }) {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    throw new Error('MISSING_GEMINI_API_KEY');
  }

  const model = getCleanModel();
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const body = {
    contents,
    generationConfig: {
      temperature: 0.4,
      ...(responseMimeType ? { responseMimeType } : {}),
    },
  };

  if (systemInstruction) {
    body.systemInstruction = {
      parts: [{ text: systemInstruction }],
    };
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Gemini API error (${res.status}): ${errText.slice(0, 200)}`);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error('Empty response from Gemini API');
  }
  return text;
}

const FALLBACK_FOOD_IMAGES = [
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1510693206972-df098062cb71?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1484723091739-30a097e8f929?q=80&w=600&auto=format&fit=crop',
];

export async function fetchMealDbImage(query, fallbackIndex = 0) {
  try {
    const q = (query || '').trim();
    if (q) {
      const searchRes = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(q)}`
      );
      if (searchRes.ok) {
        const searchData = await searchRes.json();
        const thumb = searchData?.meals?.[0]?.strMealThumb;
        if (thumb) return thumb;
      }

      const firstWord = q.split(/\s+/)[0];
      if (firstWord && firstWord.length > 2) {
        const filterRes = await fetch(
          `https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(firstWord)}`
        );
        if (filterRes.ok) {
          const filterData = await filterRes.json();
          const thumb = filterData?.meals?.[0]?.strMealThumb;
          if (thumb) return thumb;
        }
      }
    }
  } catch {
    // Ignore image lookup errors and use curated fallback
  }
  return FALLBACK_FOOD_IMAGES[fallbackIndex % FALLBACK_FOOD_IMAGES.length];
}

export async function fetchMealDbRecipesByIngredients(ingredients = []) {
  const mainIngredient = (ingredients[0] || 'egg').split(' ').pop();
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(mainIngredient)}`
  );
  if (!res.ok) return [];
  const data = await res.json();
  const meals = (data?.meals || []).slice(0, 4);

  const detailed = await Promise.all(
    meals.map(async (m, idx) => {
      try {
        const detailRes = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${m.idMeal}`
        );
        const detailData = await detailRes.json();
        const meal = detailData?.meals?.[0];
        const mealIngredients = [];
        for (let i = 1; i <= 20; i++) {
          const ing = meal?.[`strIngredient${i}`]?.trim();
          if (ing) mealIngredients.push(ing);
        }
        const steps = (meal?.strInstructions || '')
          .split(/\r?\n+/)
          .map((s) => s.trim())
          .filter((s) => s.length > 10)
          .slice(0, 6);

        return {
          id: `mealdb_${m.idMeal}`,
          title: meal?.strMeal || m.strMeal,
          description: `${meal?.strArea || 'Classic'} ${meal?.strCategory || 'dish'} prepared with ${mealIngredients.slice(0, 4).join(', ')}.`,
          matchPercent: 92 - idx * 4,
          prepTime: `${15 + idx * 5} mins`,
          difficulty: idx === 0 ? 'Easy' : 'Medium',
          calories: `${310 + idx * 45} kcal`,
          image: meal?.strMealThumb || m.strMealThumb,
          matchedIngredients: mealIngredients.slice(0, 3),
          otherIngredients: mealIngredients.slice(3, 8),
          steps: steps.length ? steps : ['Prepare ingredients.', 'Cook until tender.', 'Serve warm.'],
        };
      } catch {
        return null;
      }
    })
  );

  return detailed.filter(Boolean);
}

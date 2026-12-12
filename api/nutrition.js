export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  try {
    const urlObj = new URL(req.url, 'http://localhost');
    const mode = (req.body?.mode || urlObj.searchParams.get('mode') || 'food').toLowerCase();
    const query = (req.body?.q || urlObj.searchParams.get('q') || '').trim();

    if (mode === 'random-meal') {
      const mealRes = await fetch('https://www.themealdb.com/api/json/v1/1/random.php');
      if (!mealRes.ok) throw new Error('TheMealDB request failed');
      const mealData = await mealRes.json();
      const meal = formatMeal(mealData?.meals?.[0]);
      return res.status(200).json({ success: true, meals: meal ? [meal] : [] });
    }

    if (mode === 'meals') {
      const endpoint = query
        ? `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`
        : 'https://www.themealdb.com/api/json/v1/1/search.php?s=chicken';
      const mealRes = await fetch(endpoint);
      if (!mealRes.ok) throw new Error('TheMealDB request failed');
      const mealData = await mealRes.json();
      const meals = (mealData?.meals || []).slice(0, 8).map(formatMeal).filter(Boolean);
      return res.status(200).json({ success: true, meals });
    }

    // Default: OpenFoodFacts free search OR direct barcode lookup (no key required)
    const searchTerm = query || 'chicken breast';
    const isBarcode = /^\d{8,14}$/.test(searchTerm);

    if (isBarcode) {
      const barcodeRes = await fetch(
        `https://world.openfoodfacts.org/api/v0/product/${encodeURIComponent(searchTerm)}.json`,
        { headers: { 'User-Agent': 'FridgoPortfolioApp/1.0' } }
      );
      if (!barcodeRes.ok) throw new Error(`OpenFoodFacts barcode error (${barcodeRes.status})`);
      const barcodeData = await barcodeRes.json();
      const p = barcodeData?.status === 1 ? barcodeData.product : null;
      if (!p) {
        return res.status(200).json({ success: true, items: [] });
      }
      const n = p.nutriments || {};
      return res.status(200).json({
        success: true,
        items: [
          {
            id: p.code || searchTerm,
            name: (p.product_name || `Product ${searchTerm}`).trim(),
            brand: (p.brands || '').split(',')[0].trim() || 'Packaged Product',
            image: p.image_front_small_url || null,
            serving: p.serving_size || '100g',
            nutriScore: p.nutriscore_grade ? String(p.nutriscore_grade).toUpperCase() : null,
            kcal: Math.round(Number(n['energy-kcal_100g'] ?? n['energy-kcal'] ?? 0)),
            protein: Number(Number(n.proteins_100g ?? n.proteins ?? 0).toFixed(1)),
            carbs: Number(Number(n.carbohydrates_100g ?? n.carbohydrates ?? 0).toFixed(1)),
            fat: Number(Number(n.fat_100g ?? n.fat ?? 0).toFixed(1)),
            fiber: Number(Number(n.fiber_100g ?? n.fiber ?? 0).toFixed(1)),
            sugar: Number(Number(n.sugars_100g ?? n.sugars ?? 0).toFixed(1)),
          },
        ],
      });
    }

    const offUrl = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(
      searchTerm
    )}&search_simple=1&action=process&json=1&page_size=12&fields=code,product_name,brands,image_front_small_url,nutriments,nutriscore_grade,serving_size`;

    const offRes = await fetch(offUrl, {
      headers: { 'User-Agent': 'FridgoPortfolioApp/1.0' },
    });

    if (!offRes.ok) {
      throw new Error(`OpenFoodFacts error (${offRes.status})`);
    }

    const offData = await offRes.json();
    const items = (offData?.products || [])
      .filter((p) => p?.product_name && p?.nutriments && (p.nutriments['energy-kcal_100g'] != null || p.nutriments['energy-kcal'] != null))
      .slice(0, 8)
      .map((p, idx) => {
        const n = p.nutriments || {};
        const kcal = Math.round(Number(n['energy-kcal_100g'] ?? n['energy-kcal'] ?? 0));
        const protein = Number(Number(n.proteins_100g ?? n.proteins ?? 0).toFixed(1));
        const carbs = Number(Number(n.carbohydrates_100g ?? n.carbohydrates ?? 0).toFixed(1));
        const fat = Number(Number(n.fat_100g ?? n.fat ?? 0).toFixed(1));
        const fiber = Number(Number(n.fiber_100g ?? n.fiber ?? 0).toFixed(1));
        const sugar = Number(Number(n.sugars_100g ?? n.sugars ?? 0).toFixed(1));

        return {
          id: p.code || `food_${Date.now()}_${idx}`,
          name: p.product_name.trim(),
          brand: (p.brands || '').split(',')[0].trim() || 'Generic',
          image: p.image_front_small_url || null,
          serving: p.serving_size || '100g',
          nutriScore: p.nutriscore_grade ? String(p.nutriscore_grade).toUpperCase() : null,
          kcal,
          protein,
          carbs,
          fat,
          fiber,
          sugar,
        };
      });

    return res.status(200).json({ success: true, items });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message || 'Nutrition lookup failed',
    });
  }
}

function formatMeal(meal) {
  if (!meal) return null;
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim();
    if (name) {
      ingredients.push(measure ? `${measure} ${name}` : name);
    }
  }
  const steps = (meal.strInstructions || '')
    .split(/\r?\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 8);

  return {
    id: meal.idMeal,
    title: meal.strMeal,
    category: meal.strCategory || 'Main',
    area: meal.strArea || 'International',
    image: meal.strMealThumb,
    youtube: meal.strYoutube || null,
    ingredients,
    steps,
  };
}

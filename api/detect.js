import { callGemini } from './_gemini.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  try {
    const { imageBase64, mimeType = 'image/jpeg' } = req.body || {};

    if (!imageBase64) {
      return res.status(400).json({ success: false, error: 'Missing imageBase64 payload' });
    }

    const cleanBase64 = imageBase64.includes(',') ? imageBase64.split(',')[1] : imageBase64;

    const prompt = `Analyze this refrigerator or food image and list every clearly visible edible ingredient or food/drink item.
Return a strict JSON object with this exact shape:
{
  "ingredients": [
    {
      "name": "Ingredient Name",
      "category": "Vegetables | Dairy/Protein | Meat/Fish | Fruits | Bakery | Other",
      "quantity": "short estimated quantity like '6 pcs', '1L', '200g', or '1 unit'",
      "confidence": 0.94
    }
  ]
}
Rules:
- Only include real food/drink items visible in the image.
- Keep names concise and standard (e.g., "Organic Eggs", "Cherry Tomatoes", "Whole Milk").
- Confidence must be a number between 0.75 and 0.99.
- Maximum 12 items.`;

    const rawText = await callGemini({
      responseMimeType: 'application/json',
      contents: [
        {
          role: 'user',
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType,
                data: cleanBase64,
              },
            },
          ],
        },
      ],
    });

    const parsed = JSON.parse(rawText);
    const ingredients = (parsed?.ingredients || []).map((item, idx) => ({
      id: `det_${Date.now()}_${idx}`,
      name: String(item.name || 'Ingredient').trim(),
      category: item.category || 'Other',
      quantity: item.quantity || '1 unit',
      confidence: typeof item.confidence === 'number' ? Math.min(0.99, Math.max(0.7, item.confidence)) : 0.92,
      addedAt: new Date().toISOString(),
    }));

    return res.status(200).json({ success: true, ingredients });
  } catch (err) {
    const status = err.message === 'MISSING_GEMINI_API_KEY' ? 503 : 500;
    return res.status(status).json({
      success: false,
      error: err.message || 'Failed to analyze image',
    });
  }
}

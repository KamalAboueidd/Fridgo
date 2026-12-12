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

    const prompt = `Inspect this image carefully.
First determine if this image actually contains food, drinks, groceries, or an open refrigerator/pantry.
Return a strict JSON object with this exact shape:
{
  "isFoodImage": true,
  "ingredients": [
    {
      "name": "Ingredient Name",
      "category": "Vegetables | Dairy/Protein | Meat/Fish | Fruits | Bakery | Other",
      "quantity": "short estimated quantity like '6 pcs', '1L', '200g', or '1 unit'",
      "confidence": 0.94
    }
  ]
}
Strict accuracy rules:
- If the image shows a person, street, room, document, car, or anything WITHOUT real edible food/drinks, you MUST set "isFoodImage": false and "ingredients": [].
- NEVER hallucinate or guess ingredients that are not clearly visible in the image.
- Only include clearly visible food or drink items.
- Confidence must be a realistic number between 0.70 and 0.99.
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
    const isFoodImage = parsed?.isFoodImage !== false && Array.isArray(parsed?.ingredients) && parsed.ingredients.length > 0;
    const ingredients = isFoodImage
      ? parsed.ingredients.map((item, idx) => ({
          id: `det_${Date.now()}_${idx}`,
          name: String(item.name || 'Ingredient').trim(),
          category: item.category || 'Other',
          quantity: item.quantity || '1 unit',
          confidence: typeof item.confidence === 'number' ? Math.min(0.99, Math.max(0.7, item.confidence)) : 0.9,
          addedAt: new Date().toISOString(),
        }))
      : [];

    return res.status(200).json({ success: true, isFoodImage, ingredients });
  } catch (err) {
    const status = err.message === 'MISSING_GEMINI_API_KEY' ? 503 : 500;
    return res.status(status).json({
      success: false,
      error: err.message || 'Failed to analyze image',
    });
  }
}

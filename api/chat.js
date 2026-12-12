import { callGemini } from './_gemini.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  try {
    const {
      message = '',
      recipe = null,
      available_ingredients = [],
      history = [],
      language = 'en',
    } = req.body || {};

    if (!message.trim()) {
      return res.status(400).json({ success: false, error: 'Message is required' });
    }

    const userWroteArabic = /[\u0600-\u06FF]/.test(message);
    const replyLang = userWroteArabic
      ? 'natural Egyptian/Modern Standard Arabic'
      : language === 'ar'
        ? 'natural Egyptian/Modern Standard Arabic'
        : 'concise, helpful English';

    const systemInstruction = `You are Fridgo's friendly, concise culinary assistant.
Available fridge ingredients: ${available_ingredients.join(', ') || 'Not specified'}.
Active recipe: ${recipe ? `${recipe.title} (Ingredients: ${(recipe.ingredients || []).join(', ')}; Steps: ${(recipe.directions || []).join(' | ')})` : 'None selected yet'}.
Help the user with cooking questions, ingredient substitutions, calorie estimates, portion scaling, and step-by-step guidance.
Reply in ${replyLang}. Keep answers practical and under 120 words unless asked for full steps.`;

    // Sanitize history so it starts with a user turn and alternates cleanly
    const rawHistory = Array.isArray(history) ? history.slice(-6) : [];
    const recentHistory = [];
    for (const m of rawHistory) {
      const role = m.role === 'user' ? 'user' : 'model';
      const text = String(m.content || '').trim();
      if (!text) continue;
      if (recentHistory.length === 0 && role !== 'user') continue;
      if (recentHistory.length > 0 && recentHistory[recentHistory.length - 1].role === role) continue;
      recentHistory.push({ role, parts: [{ text }] });
    }
    if (recentHistory.length > 0 && recentHistory[recentHistory.length - 1].role === 'user') {
      recentHistory.pop();
    }

    const reply = await callGemini({
      systemInstruction,
      contents: [
        ...recentHistory,
        { role: 'user', parts: [{ text: message.trim() }] },
      ],
    });

    return res.status(200).json({ success: true, reply });
  } catch (err) {
    const status = err.message === 'MISSING_GEMINI_API_KEY' ? 503 : 500;
    return res.status(status).json({
      success: false,
      error: err.message || 'Chat request failed',
    });
  }
}

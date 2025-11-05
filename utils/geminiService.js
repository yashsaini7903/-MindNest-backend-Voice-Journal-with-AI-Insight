const axios = require("axios");

async function analyzeTextWithGemini(text) {
  try {
    const prompt = `
      Analyze this text and return JSON only with these fields:
      { "sentiment": "...", "emotion": "...", "summary": "...", "moodScore": number }
      Text: "${text}"
    `;

    
    const endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

    const response = await axios.post(
      endpoint,
      {
        contents: [{ parts: [{ text: prompt }] }],
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY,
        },
      }
    );

    let aiText = response?.data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

    // ✅ Remove Markdown fences and extra text before parsing
    aiText = aiText
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .replace(/[\u0000-\u001F]+/g, "") // remove control chars
      .trim();

    // ✅ Try to parse clean JSON
    let parsed;
    try {
      parsed = JSON.parse(aiText);
    } catch {
      console.warn("Gemini returned non-JSON output, using fallback.");
      parsed = {
        sentiment: "Neutral",
        emotion: "Calm",
        summary: aiText.slice(0, 200),
        moodScore: 70,
      };
    }

    return parsed;
  } catch (error) {
    console.error("Gemini API Error:", error.response?.data || error.message);
    return {
      sentiment: "Neutral",
      emotion: "Neutral",
      summary: "",
      moodScore: 70,
    };
  }
}

module.exports = { analyzeTextWithGemini };

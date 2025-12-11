import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
// Note: In a real production app, ensure this is behind a proxy if API_KEY is sensitive,
// but for client-side demos using process.env.API_KEY is standard pattern here.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const fetchCurrencyInsight = async (base: string, target: string): Promise<string> => {
  try {
    const model = "gemini-2.5-flash";
    const prompt = `
      Provide a concise, 2-sentence summary about the current relationship between ${base} and ${target} currencies. 
      Mention if it's generally stable or volatile recently. 
      Do not give financial advice. 
      Keep it informative and professional.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "Insight currently unavailable.";
  } catch (error) {
    console.error("Error fetching AI insight:", error);
    return "Could not retrieve AI insights at this time.";
  }
};

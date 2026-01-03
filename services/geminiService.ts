
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getWorkoutSuggestions = async (bmi: number, category: string, weight: number) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User BMI: ${bmi} (${category}), Weight: ${weight}kg. Suggest 3 specific exercises and a short health tip. Return strictly JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  benefit: { type: Type.STRING },
                  intensity: { type: Type.STRING }
                },
                required: ["name", "benefit", "intensity"]
              }
            },
            healthTip: { type: Type.STRING }
          },
          required: ["suggestions", "healthTip"]
        }
      }
    });
    
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};


import { GoogleGenAI, Type } from "@google/genai";
import { IndiaLocation, RouteSuggestion } from "../types";

export const getSmartRoute = async (
  currentLocation: string,
  destination: string,
  allSpots: IndiaLocation[]
): Promise<RouteSuggestion> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const spotData = allSpots.map(s => `${s.name} (Crowd: ${s.crowdLevel})`).join(', ');

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Suggest 3 distinct route options from ${currentLocation} to ${destination} in Udaipur.
    Current crowd data: ${spotData}. 
    Options should be: 1. Safest (lowest crowd), 2. Fastest (most direct), 3. Heritage (passes scenic spots).
    Return JSON format.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          options: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING },
                path: { type: Type.ARRAY, items: { type: Type.STRING } },
                estimatedTime: { type: Type.STRING },
                safetyScore: { type: Type.NUMBER },
                reasoning: { type: Type.STRING }
              },
              required: ["label", "path", "estimatedTime", "safetyScore", "reasoning"]
            }
          }
        },
        required: ["options"]
      }
    }
  });

  try {
    const text = response.text || '{"options": []}';
    return JSON.parse(text);
  } catch (e) {
    return {
      options: [{
        label: "Default",
        path: [currentLocation, destination],
        estimatedTime: "15 mins",
        safetyScore: 90,
        reasoning: "Standard direct path suggested."
      }]
    };
  }
};

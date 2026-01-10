
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

export const generateMockupImage = async (prompt: string): Promise<string | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `High-fidelity mobile UI mockup for a healthcare app named "MoleWatch". ${prompt}. The design should be clean, professional, using a minimalist white and teal color palette. High resolution, 4k, mobile app showcase style.`
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "9:16"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Error generating mockup:", error);
    return null;
  }
};

export const analyzeMoleImage = async (base64Image: string): Promise<any | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    
    // Extract base64 data correctly (strip prefix)
    const base64Data = base64Image.split(',')[1] || base64Image;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Data
            }
          },
          {
            text: "Analyze this mole for dermatological tracking using the ABCDE criteria (Asymmetry, Border, Color, Diameter). Provide a structured JSON response with a score (1-10, where 10 is high risk/irregularity) and a short label for each. Also suggest a status (stable, monitoring, urgent) and a short overall explanation. Do not give medical advice, provide analysis for tracking purposes only."
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            asymmetry: { type: Type.OBJECT, properties: { score: { type: Type.NUMBER }, label: { type: Type.STRING } } },
            border: { type: Type.OBJECT, properties: { score: { type: Type.NUMBER }, label: { type: Type.STRING } } },
            color: { type: Type.OBJECT, properties: { score: { type: Type.NUMBER }, label: { type: Type.STRING } } },
            diameter: { type: Type.OBJECT, properties: { score: { type: Type.NUMBER }, label: { type: Type.STRING } } },
            status: { type: Type.STRING },
            explanation: { type: Type.STRING },
            riskPercentage: { type: Type.NUMBER }
          }
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error analyzing mole:", error);
    return null;
  }
};

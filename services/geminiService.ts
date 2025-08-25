
import { GoogleGenAI, Type } from "@google/genai";
import { NutritionData } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const nutritionSchema = {
  type: Type.OBJECT,
  properties: {
    calories: { type: Type.NUMBER, description: "Total calories per serving. Should be a number." },
    protein: { type: Type.NUMBER, description: "Grams of protein per serving. Should be a number." },
    carbohydrates: { type: Type.NUMBER, description: "Grams of total carbohydrates per serving. Should be a number." },
    fat: { type: Type.NUMBER, description: "Grams of total fat per serving. Should be a number." },
    servingSize: { type: Type.STRING, description: "The serving size, e.g., '1 cup (220g)' or '2 cookies (28g)'" },
  },
  required: ["calories", "protein", "carbohydrates", "fat", "servingSize"],
};

export const extractNutritionFromImage = async (base64Image: string): Promise<NutritionData> => {
  const imagePart = {
    inlineData: {
      mimeType: 'image/jpeg',
      data: base64Image,
    },
  };

  const textPart = {
    text: `Analyze the nutrition facts label in this image. Extract the values for Calories, Total Fat, Total Carbohydrate, and Protein. Also extract the Serving Size. If a value is not found, return 0 for numerical fields and 'N/A' for the serving size. Return the result in the requested JSON format.`
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, textPart] },
      config: {
        responseMimeType: 'application/json',
        responseSchema: nutritionSchema,
      }
    });
    
    const jsonText = response.text.trim();
    const parsedData = JSON.parse(jsonText) as NutritionData;
    
    // Validate and sanitize data
    return {
      calories: typeof parsedData.calories === 'number' ? parsedData.calories : 0,
      protein: typeof parsedData.protein === 'number' ? parsedData.protein : 0,
      carbohydrates: typeof parsedData.carbohydrates === 'number' ? parsedData.carbohydrates : 0,
      fat: typeof parsedData.fat === 'number' ? parsedData.fat : 0,
      servingSize: typeof parsedData.servingSize === 'string' ? parsedData.servingSize : 'N/A',
    };

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to analyze nutrition label. Please try again or enter the details manually.");
  }
};

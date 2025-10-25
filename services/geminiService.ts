
import { GoogleGenAI, Type } from "@google/genai";
import type { AdAnalysisResult } from '../types';

// Ensure the API key is available from environment variables.
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Analyzes ad media (image) using the Gemini API.
 * 
 * @param base64Image The base64 encoded image data.
 * @param mimeType The MIME type of the image.
 * @param userQuery The user's specific query about the ad.
 * @returns A promise that resolves to an AdAnalysisResult object.
 */
export const analyzeAd = async (
  base64Image: string,
  mimeType: string,
  userQuery: string
): Promise<AdAnalysisResult> => {
  const model = 'gemini-2.5-pro';

  const imagePart = {
    inlineData: {
      data: base64Image,
      mimeType: mimeType,
    },
  };

  const systemInstruction = `You are a world-class advertising analyst and creative director. 
Your task is to analyze the provided advertisement image based on a user's specific query. 
After the analysis, you must provide three distinct, creative, and actionable recommendations for alternative ad concepts that align with the user's goal.
The output MUST be in a valid JSON format.`;
  
  const userPrompt = `Please analyze this ad. Here is my goal: "${userQuery}"`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: { parts: [imagePart, { text: userPrompt }] },
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            analysis: {
              type: Type.STRING,
              description: "A detailed analysis of the ad based on the user's query. This should be thorough, insightful, and written in well-structured paragraphs."
            },
            recommendations: {
              type: Type.ARRAY,
              description: "An array of exactly three strings, each containing a creative and actionable recommendation for a new ad concept.",
              items: {
                type: Type.STRING
              }
            }
          },
          required: ["analysis", "recommendations"]
        },
        temperature: 0.7,
      },
    });

    const jsonString = response.text.trim();
    // In some cases the response might be wrapped in ```json ... ```
    const cleanedJsonString = jsonString.replace(/^```json\s*|```$/g, '');
    const parsedResult = JSON.parse(cleanedJsonString) as AdAnalysisResult;
    return parsedResult;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get analysis from Gemini API.");
  }
};

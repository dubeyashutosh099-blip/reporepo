
import { GoogleGenAI, Modality } from "@google/genai";

// Ensure the API key is available from environment variables.
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const model = 'gemini-2.5-flash-image-preview';

/**
 * Generates a portrait using the Gemini API.
 * @param base64ImageData - The base64 encoded string of the source image.
 * @param mimeType - The MIME type of the source image (e.g., 'image/jpeg').
 * @param prompt - The text prompt to guide the image generation.
 * @returns A promise that resolves to the base64 string of the generated image.
 */
export const generatePortrait = async (base64ImageData: string, mimeType: string, prompt: string): Promise<string> => {
  // The API expects the raw base64 data, without the 'data:mime/type;base64,' prefix.
  const pureBase64 = base64ImageData.split(',')[1];
  if (!pureBase64) {
    throw new Error("Invalid base64 image data provided.");
  }

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              data: pureBase64,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        // Must specify that the response can include an image.
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    if (response.candidates && response.candidates.length > 0) {
      const candidate = response.candidates[0];
      for (const part of candidate.content.parts) {
        if (part.inlineData) {
          // Reconstruct the full data URL for display.
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    
    // If no image part is found in the response.
    throw new Error("The AI did not generate an image. Please try a different source photo.");

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    // Provide a more user-friendly error message.
    throw new Error("Failed to generate the portrait due to an API error. Please check your connection or try again later.");
  }
};

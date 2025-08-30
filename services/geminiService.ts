import { GoogleGenAI, Modality } from "@google/genai";
import type { AspectRatio } from '../types';

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. Using a placeholder. The app may not function correctly without a valid API key.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "YOUR_API_KEY_HERE" });

/**
 * Generates a thumbnail using an input image, a prompt, and an aspect ratio.
 * @param base64Image - The base64 encoded string of the source image.
 * @param mimeType - The MIME type of the source image.
 * @param prompt - The user's text prompt for the generation.
 * @param aspectRatio - The desired aspect ratio ('16:9' or '9:16').
 * @returns A promise that resolves to the data URL of the generated image.
 */
export const generateThumbnail = async (
  base64Image: string,
  mimeType: string,
  prompt: string,
  aspectRatio: AspectRatio
): Promise<string> => {
  try {
    const fullPrompt = `Based on the provided image, create a new image that incorporates the following creative direction: "${prompt}". The final image must have a cinematic feel and strictly adhere to a ${aspectRatio} aspect ratio.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          { text: fullPrompt },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });
    
    const imagePart = response.candidates?.[0]?.content?.parts?.find(part => part.inlineData);

    if (imagePart?.inlineData) {
      return `data:${imagePart.inlineData.mimeType};base64,${imagePart.inlineData.data}`;
    }

    const textPart = response.text;
    throw new Error(`AI did not return an image. Response: ${textPart || 'No text response.'}`);

  } catch (error) {
    console.error("Error generating thumbnail:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate thumbnail: ${error.message}`);
    }
    throw new Error("An unknown error occurred during thumbnail generation.");
  }
};

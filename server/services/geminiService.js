import { GoogleGenAI, Modality } from "@google/genai";
import dotenv from 'dotenv';

dotenv.config();

/**
 * Edit images using Google Gemini AI
 * @param {Object} useCase - The use case configuration
 * @param {Array} files - Array of file objects with buffer, type, and name
 * @returns {Promise<string>} Base64 encoded image data URL
 */
export const editImage = async (useCase, files) => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY environment variable not set.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  if (files.length < 2) {
    throw new Error("Two images are required for this operation.");
  }

  const [mainImageFile, refImageFile] = files;

  // Convert buffer to base64
  const mainImageBase64 = {
    mimeType: mainImageFile.type,
    data: mainImageFile.buffer.toString('base64')
  };

  const refImageBase64 = {
    mimeType: refImageFile.type,
    data: refImageFile.buffer.toString('base64')
  };

  const mainImagePart = {
    inlineData: {
      data: mainImageBase64.data,
      mimeType: mainImageBase64.mimeType,
    },
  };

  const refImagePart = {
    inlineData: {
      data: refImageBase64.data,
      mimeType: refImageBase64.mimeType,
    },
  };

  const textPart = {
    text: useCase.prompt,
  };

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [mainImagePart, refImagePart, textPart],
    },
    config: {
      responseModalities: [Modality.IMAGE],
    },
  });

  // Find the image part in the response
  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      const base64ImageBytes = part.inlineData.data;
      const mimeType = part.inlineData.mimeType;
      return `data:${mimeType};base64,${base64ImageBytes}`;
    }
  }

  throw new Error("No image found in the API response.");
};

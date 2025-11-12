
import { GoogleGenAI, Modality } from "@google/genai";
import type { UseCase } from '../types';

const fileToBase64 = (file: File): Promise<{ mimeType: string, data: string }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      const data = result.split(',')[1];
      resolve({ mimeType: file.type, data });
    };
    reader.onerror = (error) => reject(error);
  });
};

export const editImage = async (useCase: UseCase, images: File[]): Promise<string> => {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set.");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    if (images.length < 2) {
        throw new Error("Two images are required for this operation.");
    }

    const [mainImageFile, refImageFile] = images;

    const [mainImageBase64, refImageBase64] = await Promise.all([
        fileToBase64(mainImageFile),
        fileToBase64(refImageFile)
    ]);
    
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
        const base64ImageBytes: string = part.inlineData.data;
        const mimeType = part.inlineData.mimeType;
        return `data:${mimeType};base64,${base64ImageBytes}`;
      }
    }

    throw new Error("No image found in the API response.");
};

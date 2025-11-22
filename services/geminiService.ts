import { GoogleGenAI, Type } from "@google/genai";
import { Photo } from "../types";

// Initialize the client
// Note: API_KEY is expected to be available in process.env
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePhotoStory = async (photos: Photo[]): Promise<string> => {
  if (photos.length === 0) return "没有照片可供分析。";

  try {
    // Prepare image parts
    const imageParts = photos.map((photo) => {
        if (!photo.base64) {
            throw new Error(`Image ${photo.id} is missing base64 data`);
        }
        // Remove data URL prefix if present to get raw base64
        const base64Data = photo.base64.split(',')[1]; 
        return {
            inlineData: {
                mimeType: photo.file.type,
                data: base64Data
            }
        };
    });

    const promptPart = {
        text: "这是一组精选照片。请你作为一名富有创意的策展人：1. 用中文给这组照片起一个简短、吸引人的标题。 2. 用中文写一段温暖、引人入胜的短文（100字以内），描述这些照片共同传达的氛围、事件或故事。"
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash', // Using Flash for speed and multimodal capabilities
      contents: {
          parts: [...imageParts, promptPart]
      },
    });

    return response.text || "无法生成故事。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "抱歉，暂时无法分析这些照片。请检查您的网络连接或 API 密钥。";
  }
};

// Helper to convert File to Base64
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};
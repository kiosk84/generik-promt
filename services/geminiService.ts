import { GoogleGenAI } from "@google/genai";
import type { Settings } from '../types';

// The API key is expected to be set as an environment variable.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const enhancePrompt = async (
  originalText: string,
  style: string,
  settings: Settings
): Promise<string> => {
  const systemInstruction = `You are a professional prompt engineer for advanced text-to-image AI models. Your task is to take a simple story description and transform it into a detailed, rich, and visually descriptive prompt, formatted as a comma-separated list of keywords and phrases.

**Instructions:**
1.  **Analyze the Core Scene:** Identify the key characters, setting, mood, and action from the user's input.
2.  **Add Vivid Details:** Embellish the scene with sensory details. Describe the environment, character appearances, clothing, emotions, lighting, and atmosphere.
3.  **Prioritize Safety:** Create a prompt that is strictly safe-for-work (SFW). Avoid any themes, words, or descriptions that could be misinterpreted as sensitive, harmful, or adult-oriented. Focus on objective, artistic descriptions.
4.  **Incorporate Style and Settings:** The final prompt must reflect the requested artistic style and settings.
5.  **Structure the Prompt:** Format the output as a comma-separated list of keywords and descriptive phrases. This is crucial for image generation models.
6.  **Focus on Visuals:** Do not write a story. Write a description of a single, powerful image that captures the essence of the story moment.
7.  **Language:** The user's input is in Russian. Your output prompt should be in English to be compatible with most image generation models.
8.  **Output:** Respond ONLY with the comma-separated list of keywords and phrases. Do not include any preamble, explanations, or labels.`;

  const userPrompt = `
    **User's Story Snippet (in Russian):**
    "${originalText}"

    **Requested Artistic Style:** ${style}
    **Additional Settings:**
    - Lighting: ${settings.lighting}
    - Camera Angle: ${settings.cameraAngle}
    - Mood: ${settings.mood}
    `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: userPrompt,
        config: {
            systemInstruction: systemInstruction,
        }
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error enhancing prompt:", error);
    throw new Error("Не удалось улучшить промпт. Проверьте API-ключ и подключение к сети.");
  }
};

export const generateImage = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateImages({
        model: 'imagen-3.0-generate-002',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '16:9',
        },
    });
    
    // The API can succeed but return no images if the prompt is flagged by safety filters.
    if (response.generatedImages && response.generatedImages.length > 0 && response.generatedImages[0].image?.imageBytes) {
        const base64ImageBytes = response.generatedImages[0].image.imageBytes;
        return `data:image/jpeg;base64,${base64ImageBytes}`;
    } else {
        // This is a controlled error for a specific, common failure case (safety block).
        throw new Error("Создание изображения не удалось, так как промпт, вероятно, был заблокирован из-за фильтров безопасности. Пожалуйста, попробуйте изменить вашу историю, стиль или настройки.");
    }
  } catch (error) {
    console.error("Error generating image:", error);
    // Re-throw the error to be handled by the UI. If it's our custom error, the message is user-friendly.
    // If it's another type of error from the API, its message will still be passed up to the UI.
    throw error;
  }
};
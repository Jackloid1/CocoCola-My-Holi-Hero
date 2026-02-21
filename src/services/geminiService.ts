import { GoogleGenAI } from '@google/genai';

export async function generatePoster(name: string, photoBase64: string, mimeType: string, enhance: boolean): Promise<string> {
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("API key is missing.");
  }
  // Create a new instance right before making an API call to ensure it uses the most up-to-date API key
  const ai = new GoogleGenAI({ apiKey });
  
  const prompt = `Ultra-cinematic Holi festival hero poster, vertical format, a giant glossy 3D Coca-Cola bottle standing upright with the name "${name}" written clearly in bold white Coca-Cola style typography on the bottle label. The user and South Indian superstar Yash are standing heroically beside the giant Coke bottle. Both the user and Yash have big smiles and are holding Coca-Cola glass bottles. Both are wearing traditional modern Indian outfits subtly splashed with vibrant Holi colors (pink, orange, green, yellow). The user should look exactly like the person in the provided reference photo. Dramatic cinematic lighting with warm highlights and cool shadows, color powder frozen mid-air, festive atmosphere, shallow depth of field, high contrast, ultra-realistic, premium brand aesthetic, studio quality, no blur, no distortion, no extra text, clean background with cinematic haze, high detail, 8K realism. ${enhance ? 'Enhance the poses to look more heroic and cinematic.' : ''}`;
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: {
      parts: [
        {
          inlineData: {
            data: photoBase64.split(',')[1] || photoBase64,
            mimeType: mimeType,
          },
        },
        {
          text: prompt,
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "3:4",
        imageSize: "4K"
      }
    }
  });
  
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
  }
  
  throw new Error("No image generated.");
}

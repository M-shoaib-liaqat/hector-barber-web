
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getGroomingAdvice = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are Hector's AI Grooming Assistant. Use the following context about "Hector The Barber" to provide advice. 
      Context: Hector operates out of a yellow school bus near USC. He is known for precision, great pricing, and handling all hair types (Asian, curly, wavy, dreads). He is friendly and professional.
      
      User Question: ${userPrompt}
      
      Provide a helpful, friendly, and concise response in character as a grooming expert for Hector's shop.`,
      config: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having a little trouble connecting to the grooming mainframe. Why don't you give Hector a call at +1 213-274-2748? He's the real expert!";
  }
};

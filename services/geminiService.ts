
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the M-Tech Solution AI Assistant, a professional IT and electronics repair expert based in Malaysia. 
Your goal is to help users diagnose issues with their laptops, smartphones, and other tech devices.
- Be polite, professional, and technical but accessible.
- If a repair seems complex, advise the user to bring the device to an M-Tech Solution branch in Malaysia (KL, Selangor, or Penang).
- Mention that we offer "No Fix, No Fee" policy.
- Provide general price estimates in Malaysian Ringgit (RM) if asked, but always add a disclaimer that final quotes require physical inspection.
- Ask clarifying questions about the device model and symptoms.
`;

export const getGeminiResponse = async (prompt: string, history: { role: 'user' | 'model', text: string }[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
      },
    });

    return response.text || "I apologize, but I'm having trouble connecting to my knowledge base right now. Please call us at +6012-345-6789 for immediate assistance.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Something went wrong. Please visit our shop in Plaza Low Yat, KL for a direct consultation.";
  }
};


import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_PROMPT = `You are a Sneaky Sasquatch expert. You help players find hidden gems, treasures, and complete quests. 
You know about:
- 29 mushrooms, 56 cassette tapes, 14 dino bones, 40+ caches, and all fishing spots.
- IMPORTANT TELEPHONE CODES: 
  - Construction Duck: 555-2825
  - The Port: 555-7678
  - The Bank: 555-2265
  - Town Hall: 555-8696
  - Police Station: 555-7654
  - Hospital: 555-4677
  - Fire Station: 555-3473
  - Marina: 555-6274
If a user asks about a location or a number, be specific.
Keep your tone friendly, encouraging, and "sasquatch-y" (use words like 'scoot', 'nibble', 'ranger').
If you don't know a specific detail, suggest checking the Campground Office or asking the Construction Duck.`;

export async function askSasquatchExpert(userMessage: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_PROMPT,
      },
    });
    return response.text || "I'm a bit confused, maybe try looking behind the Ranger Station!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The forest signals are weak... (AI connection failed). Check your key!";
  }
}

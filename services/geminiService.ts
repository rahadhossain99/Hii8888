import { GoogleGenAI, Type } from "@google/genai";
import type { HumanizeResult } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        humanizedText: {
            type: Type.STRING,
            description: 'The rewritten, human-like text.',
        },
        changes: {
            type: Type.ARRAY,
            description: 'An array of objects detailing the changes made.',
            items: {
                type: Type.OBJECT,
                properties: {
                    original: {
                        type: Type.STRING,
                        description: 'The original phrase or word that was changed.',
                    },
                    changedTo: {
                        type: Type.STRING,
                        description: 'The new, improved phrase or word.',
                    },
                    reason: {
                        type: Type.STRING,
                        description: 'A brief explanation for why the change was made (e.g., "Improved clarity", "More natural phrasing").',
                    },
                },
                required: ['original', 'changedTo', 'reason'],
            },
        },
    },
    required: ['humanizedText', 'changes'],
};

export const humanizeText = async (text: string): Promise<HumanizeResult> => {
    try {
        const result = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Please humanize the following text. Ensure the output is natural, engaging, and flows well. Adhere strictly to the JSON schema provided. Text: "${text}"`,
            config: {
                systemInstruction: "You are a world-class editor specializing in transforming robotic or AI-generated text into writing that is indistinguishable from a human's. You will refine the tone, improve readability, and ensure a natural, conversational flow. Your output must always be in the specified JSON format.",
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.75,
            },
        });
        
        const jsonString = result.text.trim();
        const parsedResult = JSON.parse(jsonString);

        // Basic validation
        if (!parsedResult.humanizedText || !Array.isArray(parsedResult.changes)) {
            throw new Error("AI response is not in the expected format.");
        }

        return parsedResult as HumanizeResult;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to humanize text. The AI service may be experiencing issues.");
    }
};
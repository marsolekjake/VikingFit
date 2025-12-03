import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { SYSTEM_INSTRUCTION_COACH } from '../constants';

const apiKey = process.env.API_KEY || '';

// Initialize only if key exists to prevent immediate crash, though error handling handles calls
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const getSmartInsight = async (contextData: string): Promise<string> => {
  if (!ai) return "API Key missing. Unable to generate insight.";

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze these stats and give a one-sentence professional coaching insight: ${contextData}`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_COACH,
        temperature: 0.7,
      },
    });
    return response.text || "No insight available.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Service unavailable.";
  }
};

let chatSession: Chat | null = null;

export const initializeChat = () => {
  if (!ai) return null;
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION_COACH,
    },
  });
  return chatSession;
};

export const sendMessageToCoach = async (message: string): Promise<string> => {
  if (!ai) return "Connection error. Please check your API Key.";
  
  try {
    if (!chatSession) {
      initializeChat();
    }
    
    if (!chatSession) {
      throw new Error("Chat session failed to initialize");
    }

    const response = await chatSession.sendMessage({ message });
    return response.text || "I have no response.";
  } catch (error) {
    console.error("Chat Error:", error);
    return "Unable to connect to the coaching service. Please try again.";
  }
};
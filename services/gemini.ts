import { GoogleGenAI, Chat } from "@google/genai";
import { getSystemInstruction } from "../constants";

let chatSession: Chat | null = null;
let currentUser: string = "Student";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const initChatSession = (userName: string) => {
  currentUser = userName;
  chatSession = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: getSystemInstruction(currentUser),
      temperature: 0.7,
      candidateCount: 1,
    },
  });
  return chatSession;
};

export const getChatSession = (): Chat => {
  if (!chatSession) {
    // Fallback if accessed before init
    return initChatSession(currentUser);
  }
  return chatSession;
};

export const sendMessageStream = async (text: string, image?: { data: string; mimeType: string }) => {
  const chat = getChatSession();
  try {
    let messageContent: string | any[] = text;

    if (image) {
      messageContent = [
        {
          inlineData: {
            data: image.data,
            mimeType: image.mimeType,
          },
        },
      ];
      if (text.trim()) {
        messageContent.push({ text: text });
      }
    }

    // @ts-ignore - The SDK types might be strict, but passing an array of parts is valid for message
    const result = await chat.sendMessageStream({ message: messageContent });
    return result;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
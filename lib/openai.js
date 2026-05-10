import OpenAI from "openai";

export function getAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  return new OpenAI({
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
    apiKey,
  });
}

export const MODEL = "gemini-3.1-flash-lite-preview";

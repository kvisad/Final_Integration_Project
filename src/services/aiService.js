import dotenv from 'dotenv';
import { GoogleGenAI } from "@google/genai";
import { createPrompt } from "../prompts/promptBuilder.js";
import { getBasePromptByRole } from "../prompts/rolePrompts.js"

dotenv.config({
  path: new URL('../../.env', import.meta.url),
});

export async function askAi(prompt) {
    const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        vertexai: false
    });
    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt,
    });
    return response.text;
}
function getPrompt(request){
   const promt1 = createPrompt()
   const promt2 = getBasePromptByRole()
   const result = promt2 + promt1
   return result + request
}

async function main(request) {
    const prompt = getPrompt("");
    console.log(await askAi(prompt));
}


if (import.meta.main) {
    const prompt = getPrompt("борщ");

    askAi(prompt)
        .then(console.log)
        .catch(console.error);
}
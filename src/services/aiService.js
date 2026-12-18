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
function getPromt(request){
   const promt1 = createPrompt()
   const promt2 = getBasePromptByRole()
   const result = promt2 + promt1
   return result + request
}

async function main() {
    const prompt = getPromt("");
    console.log(await askAi(prompt));
}

main();

if (import.meta.main) {
    askAi("борщ")
        .then(console.log)
        .catch(console.error);
}
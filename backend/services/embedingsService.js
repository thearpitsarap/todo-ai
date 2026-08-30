import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config({path:'C:\\Users\\HP\\Documents\\ChatGPT\\todo-ai\\backend\\.env'});

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function generateEmbedding(text) {
    const result = await ai.models.embedContent({
        model: "gemini-embedding-001",
        contents: text,
    });
    // console.log(`Embedding generation result: ${JSON.stringify(result)}`);
    return result.embeddings[0].values;
}

export const embeddingsService = {
    generateEmbedding
};
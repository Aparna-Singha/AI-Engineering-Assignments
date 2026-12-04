import 'dotenv/config';
import { ChatGoogle } from '@langchain/google';
let client;
export function geminiModel() {
  if (!process.env.GOOGLE_API_KEY) throw new Error('GOOGLE_API_KEY must be configured');
  if (!process.env.GEMINI_MODEL) throw new Error('GEMINI_MODEL must be configured');
  return client ??= new ChatGoogle(process.env.GEMINI_MODEL, { apiKey: process.env.GOOGLE_API_KEY, temperature: 0.2 });
}

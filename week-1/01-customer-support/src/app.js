import { parseRequest } from './validation.js';
export {parseRequest} from './validation.js';
import { GoogleGenAI } from '@google/genai';
import { envModel } from './config.js';
import { objectBody, requiredText, InputError } from './core.js';
import { httpApp } from './http.js';
import { ALLOWED_TONES, supportPrompt, SUPPORT_SYSTEM } from './domain.js';
let gemini;

export async function generateReply(input) {
  const config=envModel();
  gemini ??= new GoogleGenAI({apiKey:config.apiKey});
  const output=await gemini.models.generateContent({
    model:config.model, contents:supportPrompt(input),
    config:{systemInstruction:SUPPORT_SYSTEM,temperature:0.2}
  });
  return typeof output?.text === 'string' ? output.text : '';
}
export function createApp(respond=generateReply) {
  return httpApp({path:'/support/reply',parse:parseRequest,respond});
}

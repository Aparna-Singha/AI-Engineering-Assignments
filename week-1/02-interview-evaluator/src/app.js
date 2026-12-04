import { parseRequest } from './validation.js';
export {parseRequest} from './validation.js';
import { geminiModel } from './config.js';
import { objectBody, requiredText, optionalText, textContent } from './core.js';
import {httpApp} from './http.js';
import {EVALUATOR_SYSTEM,evaluationPrompt} from './domain.js';

export async function evaluate(data) {
  const output=await geminiModel().invoke([
    {role:'system',content:EVALUATOR_SYSTEM},
    {role:'user',content:evaluationPrompt(data)}
  ]);
  return textContent(output?.content);
}
export function createApp(respond=evaluate) {
  return httpApp({path:'/interview/evaluate',parse:parseRequest,respond});
}

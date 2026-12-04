import { parseRequest } from './validation.js';
export {parseRequest} from './validation.js';
import {objectBody,requiredText,finalAgentText,logToolTrace} from './core.js';import {httpApp} from './http.js';import {EXPENSE_SYSTEM} from './domain.js';

let agent;
export async function expenseAgent(){if(agent)return agent;
 const [{createAgent},{geminiModel},{expenseTools}]=await Promise.all([import('langchain'),import('./config.js'),import('./tools.js')]);
 agent=createAgent({model:geminiModel(),tools:expenseTools,systemPrompt:EXPENSE_SYSTEM});return agent;
}
export async function answerExpenses({prompt}){
 const state=await (await expenseAgent()).invoke({messages:[{role:'user',content:prompt}]});logToolTrace(state);return finalAgentText(state);
}
export function createApp(respond=answerExpenses){return httpApp({path:'/expenses/chat',parse:parseRequest,respond});}

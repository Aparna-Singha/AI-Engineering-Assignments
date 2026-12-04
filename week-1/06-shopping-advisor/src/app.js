import { parseRequest } from './validation.js';
export {parseRequest} from './validation.js';
import {objectBody,requiredText,finalAgentText,logToolTrace,toolNames} from './core.js';import {httpApp} from './http.js';import {SHOPPING_SYSTEM} from './domain.js';

let agent;
export async function shoppingAgent(){if(agent)return agent;
 const [{createAgent},{TavilySearch},{geminiModel},{storeTools}]=await Promise.all([import('langchain'),import('@langchain/tavily'),import('./config.js'),import('./tools.js')]);
 const tools=[...storeTools];
 if(process.env.TAVILY_API_KEY) tools.push(new TavilySearch({maxResults:5,searchDepth:'basic'}));
 agent=createAgent({model:geminiModel(),tools,systemPrompt:SHOPPING_SYSTEM});return agent;
}
export async function answerShopping({prompt}){
 const state=await (await shoppingAgent()).invoke({messages:[{role:'user',content:prompt}]});
 logToolTrace(state);
 // External comparisons require observed research, but no hardcoded routing of tool calls.
 const explicitExternal=/\b(compare|comparison|online price|market price|web price|other stores|external)\b/i.test(prompt);
 if(explicitExternal && !toolNames(state).some(name=>name.toLowerCase().includes('tavily'))){
   throw new Error('No verified external research for requested comparison');
 }
 return finalAgentText(state);
}
export function createApp(respond=answerShopping){return httpApp({path:'/shopping/chat',parse:parseRequest,respond});}

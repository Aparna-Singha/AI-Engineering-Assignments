import { parseRequest } from './validation.js';
export {parseRequest} from './validation.js';
import { objectBody, requiredText, stringList, positiveInteger, finalAgentText, toolNames, logToolTrace } from './core.js';
import {httpApp} from './http.js';
import {careerPrompt,RESEARCH_SYSTEM} from './domain.js';

let agent;
export async function careerAgent() {
  if (agent) return agent;
  const [{createAgent},{TavilySearch},{geminiModel}]=await Promise.all([import('langchain'),import('@langchain/tavily'),import('./config.js')]);
  if (!process.env.TAVILY_API_KEY) throw new Error('TAVILY_API_KEY must be configured');
  const search=new TavilySearch({maxResults:5,searchDepth:'basic'});
  agent=createAgent({model:geminiModel(),tools:[search],systemPrompt:RESEARCH_SYSTEM});
  return agent;
}
export async function researchCareer(input) {
  const runtime=await careerAgent();
  const state=await runtime.invoke({messages:[{role:'user',content:careerPrompt(input)}]});
  logToolTrace(state);
  if (!toolNames(state).some(name=>name.toLowerCase().includes('tavily'))) throw new Error('Required live research tool was not executed');
  return finalAgentText(state);
}
export function createApp(respond=researchCareer) {
  return httpApp({path:'/career/analyze',parse:parseRequest,respond});
}

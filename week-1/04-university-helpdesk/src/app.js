import { parseRequest } from './validation.js';
export {parseRequest} from './validation.js';
import {objectBody,requiredText,finalAgentText,logToolTrace} from './core.js';
import {httpApp} from './http.js';
import {HELPDESK_SYSTEM} from './domain.js';

let agent;
export async function universityAgent(){
  if(agent)return agent;
  const [{createAgent},{geminiModel},{universityTool}]=await Promise.all([import('langchain'),import('./config.js'),import('./tools.js')]);
  agent=createAgent({model:geminiModel(),tools:[universityTool],systemPrompt:HELPDESK_SYSTEM});
  return agent;
}
export async function answerHelpdesk({prompt}){
  const state=await (await universityAgent()).invoke({messages:[{role:'user',content:prompt}]});
  logToolTrace(state);
  return finalAgentText(state);
}
export function createApp(respond=answerHelpdesk){return httpApp({path:'/helpdesk/chat',parse:parseRequest,respond});}

import {objectBody,requiredText} from './core.js';
export function parseRequest(raw){const body=objectBody(raw);return {prompt:requiredText(body,'prompt')};}

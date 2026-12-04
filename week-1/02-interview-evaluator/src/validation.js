import {objectBody,requiredText,optionalText} from './core.js';
export function parseRequest(raw){
 const body=objectBody(raw);const data={};
 for(const field of ['topic','difficulty','question','candidateAnswer'])data[field]=requiredText(body,field);
 const referenceAnswer=optionalText(body,'referenceAnswer');
 if(referenceAnswer)data.referenceAnswer=referenceAnswer;
 return data;
}

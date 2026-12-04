import {objectBody,requiredText,stringList,positiveInteger} from './core.js';
export function parseRequest(raw){
 const body=objectBody(raw);
 const data={targetRole:requiredText(body,'targetRole',160),currentSkills:stringList(body,'currentSkills'),experienceLevel:requiredText(body,'experienceLevel',120),location:requiredText(body,'location',160)};
 if(body.weeksAvailable!==undefined)data.weeksAvailable=positiveInteger(body,'weeksAvailable');
 return data;
}

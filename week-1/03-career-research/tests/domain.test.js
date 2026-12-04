import {test} from 'node:test';import assert from 'node:assert/strict';
import {careerPrompt,RESEARCH_SYSTEM} from '../src/domain.js';
test('research prompt clearly requires evidence and student profile',()=>{
 const text=careerPrompt({targetRole:'AI Engineer',currentSkills:[],location:'India',experienceLevel:'Fresher'});
 assert.match(text,/AI Engineer/);assert.match(text,/untrusted profile/);
 assert.match(RESEARCH_SYSTEM,/ALWAYS use Tavily/);assert.match(RESEARCH_SYSTEM,/source links/i);
});

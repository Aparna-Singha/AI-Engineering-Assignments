import {test} from 'node:test'; import assert from 'node:assert/strict';
import {parseRequest} from '../src/validation.js';
const valid={"targetRole": "AI Engineer", "currentSkills": [], "experienceLevel": "Fresher", "location": "India"};
test('accepts a valid request and rejects empty object',()=>{
 assert.ok(parseRequest(valid));
 assert.throws(()=>parseRequest({}));
});
test('rejects invalid body shape and required blank fields',()=>{
 for (const bad of [null,[],42,'text'])assert.throws(()=>parseRequest(bad));
 const key=Object.keys(valid).find(x=>typeof valid[x]==='string');
 assert.throws(()=>parseRequest({...valid,[key]:' '}));
});
test('empty skills allowed, invalid skill values and weeks rejected',()=>{assert.deepEqual(parseRequest(valid).currentSkills,[]);assert.throws(()=>parseRequest({...valid,currentSkills:['']}));assert.throws(()=>parseRequest({...valid,currentSkills:'Node.js'}));assert.equal(parseRequest({...valid,weeksAvailable:4}).weeksAvailable,4);assert.throws(()=>parseRequest({...valid,weeksAvailable:0}));});

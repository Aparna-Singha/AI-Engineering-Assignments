import {test} from 'node:test'; import assert from 'node:assert/strict';
import {parseRequest} from '../src/validation.js';
const valid={"topic": "JS", "difficulty": "beginner", "question": "What is closure?", "candidateAnswer": "Some answer"};
test('accepts a valid request and rejects empty object',()=>{
 assert.ok(parseRequest(valid));
 assert.throws(()=>parseRequest({}));
});
test('rejects invalid body shape and required blank fields',()=>{
 for (const bad of [null,[],42,'text'])assert.throws(()=>parseRequest(bad));
 const key=Object.keys(valid).find(x=>typeof valid[x]==='string');
 assert.throws(()=>parseRequest({...valid,[key]:' '}));
});
test('reference answer is optional but validated',()=>{assert.ok(!('referenceAnswer' in parseRequest(valid)));assert.equal(parseRequest({...valid,referenceAnswer:' expected '}).referenceAnswer,'expected');assert.throws(()=>parseRequest({...valid,referenceAnswer:''}));});

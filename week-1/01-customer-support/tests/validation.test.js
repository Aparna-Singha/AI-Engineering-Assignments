import {test} from 'node:test'; import assert from 'node:assert/strict';
import {parseRequest} from '../src/validation.js';
const valid={"customerName": " Sam ", "complaint": "Package damaged", "tone": "FRIENDLY"};
test('accepts a valid request and rejects empty object',()=>{
 assert.ok(parseRequest(valid));
 assert.throws(()=>parseRequest({}));
});
test('rejects invalid body shape and required blank fields',()=>{
 for (const bad of [null,[],42,'text'])assert.throws(()=>parseRequest(bad));
 const key=Object.keys(valid).find(x=>typeof valid[x]==='string');
 assert.throws(()=>parseRequest({...valid,[key]:' '}));
});
test('strict tone validation and normalization',()=>{ assert.equal(parseRequest(valid).tone,'friendly');assert.throws(()=>parseRequest({...valid,tone:'angry'}));assert.throws(()=>parseRequest({...valid,complaint:3}));});

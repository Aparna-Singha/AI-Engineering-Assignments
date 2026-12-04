import { test } from 'node:test';
import assert from 'node:assert/strict';
import { objectBody, requiredText, optionalText, stringList, positiveInteger, textContent, finalAgentText, toolNames } from '../src/core.js';
test('validates object bodies and required strings', () => {
  assert.deepEqual(objectBody({a:1}), {a:1});
  for (const input of [null, [], 'x']) assert.throws(() => objectBody(input));
  assert.equal(requiredText({prompt:' hi '},'prompt'),'hi');
  for (const value of ['', ' ', null, 4]) assert.throws(() => requiredText({prompt:value},'prompt'));
});
test('validates optional text, lists and positive weeks', () => {
  assert.equal(optionalText({},'referenceAnswer'), undefined);
  assert.deepEqual(stringList({currentSkills:[]},'currentSkills'), []);
  assert.deepEqual(stringList({currentSkills:[' Node.js ']},'currentSkills'), ['Node.js']);
  for (const value of [null,'a',[4],[' ']]) assert.throws(() => stringList({currentSkills:value},'currentSkills'));
  assert.equal(positiveInteger({weeksAvailable:4},'weeksAvailable'),4);
  for (const value of [0,1.5,53,'4']) assert.throws(() => positiveInteger({weeksAvailable:value},'weeksAvailable'));
});
test('extracts only final AI text from agent state', () => {
  const state={messages:[{type:'human',content:'secret'},{type:'tool',name:'lookup',content:'raw tool output'},{type:'ai',content:[{type:'text',text:'Answer'}]}]};
  assert.equal(finalAgentText(state),'Answer');
  assert.deepEqual(toolNames(state),['lookup']);
  assert.equal(textContent([{type:'tool_use',text:'no'},{type:'text',text:' yes '}]), 'yes');
  assert.equal(finalAgentText({messages:[{type:'tool',name:'x',content:'data'}]}),'');
});

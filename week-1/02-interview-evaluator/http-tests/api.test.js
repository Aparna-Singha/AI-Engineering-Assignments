import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';
const route = '/interview/evaluate';
const good = {"topic": "JavaScript", "difficulty": "beginner", "question": "What is a closure?", "candidateAnswer": "A function inside a function"};
async function request(app, payload, raw=false) {
  const server=app.listen(0);
  await new Promise(resolve=>server.once('listening', resolve));
  try {
    const res=await fetch(`http://127.0.0.1:${server.address().port}${route}`,{ method:'POST',headers:{'content-type':'application/json'},body:raw?payload:JSON.stringify(payload) });
    return {status:res.status,body:await res.json()};
  } finally {await new Promise(resolve=>server.close(resolve));}
}
test('returns 200 response contract using an injected responder', async () => {
  const res=await request(createApp(async()=> 'test output'),good);
  assert.equal(res.status,200); assert.deepEqual(res.body,{response:'test output'});
});
test('rejects invalid input before calling model', async () => {
  let calls=0;
  const res=await request(createApp(async()=>{ calls++; return 'should not happen'; }),{});
  assert.equal(res.status,400);assert.equal(calls,0);
});
test('handles empty AI output and upstream errors with HTTP 502', async () => {
  for (const run of [async()=>'',async()=>{throw new Error('secret upstream detail')}]) {
    const res=await request(createApp(run),good);
    assert.equal(res.status,502);assert.ok(!JSON.stringify(res.body).includes('secret'));
  }
});
test('rejects malformed JSON', async () => {
  const res=await request(createApp(async()=> 'ok'), '{bad', true);
  assert.equal(res.status,400);
});

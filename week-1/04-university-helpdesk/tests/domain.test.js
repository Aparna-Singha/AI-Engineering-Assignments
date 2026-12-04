import {test} from 'node:test';import assert from 'node:assert/strict';
import {UNIVERSITY_INFORMATION,lookupUniversity,HELPDESK_SYSTEM} from '../src/domain.js';
test('exactly six official university policies',()=>{
  assert.equal(UNIVERSITY_INFORMATION.length,6);
  assert.match(lookupUniversity('attendance').policies[0].information,/75%/);
  assert.match(lookupUniversity('fees').policies[0].information,/December 5/);
  assert.match(lookupUniversity('scholarship').policies[0].information,/eligible to apply/);
});
test('normalizes paraphrases and supports multi-topic queries',()=>{
  assert.equal(lookupUniversity(' closing time for the LIBRARY ').policies[0].topic,'library');
  assert.deepEqual(lookupUniversity('When are exams and fees?').policies.map(p=>p.topic),['examination','fees']);
  assert.equal(lookupUniversity('WiFi password').found,false);
  assert.throws(()=>lookupUniversity(''));
});
test('agent instruction prohibits policy invention',()=>assert.match(HELPDESK_SYSTEM,/MUST come from|get_university_information/));

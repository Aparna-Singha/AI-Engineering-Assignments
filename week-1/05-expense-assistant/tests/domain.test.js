import {test} from 'node:test';import assert from 'node:assert/strict';
import {ORIGINAL_EXPENSES,totalExpenses,categoryExpenses,expenseBreakdown,budgetStatus} from '../src/domain.js';
test('all official totals are computed from records',()=>{
 assert.equal(ORIGINAL_EXPENSES.length,10);assert.equal(totalExpenses(),13500);
 assert.deepEqual(Object.fromEntries(expenseBreakdown().map(x=>[x.category,x.amount])),{shopping:5500,entertainment:2200,food:2200,travel:1800,utilities:1800});
 assert.equal(categoryExpenses(' FOOD ').total,2200);
 assert.equal(categoryExpenses('rent').found,false);
 assert.equal(budgetStatus().remaining,6500);
});
test('proposed purchase over budget calculated deterministically',()=>{
 const result=budgetStatus(undefined,undefined,8000);
 assert.equal(result.canAffordWithinBudget,false);
 assert.equal(result.exceedsRemainingBy,1500);
 assert.equal(result.remainingAfterProposal,-1500);
});
test('calculations support empty dataset and over-budget cases',()=>{
 assert.equal(totalExpenses([]),0);
 assert.equal(budgetStatus([],20000).remaining,20000);
 assert.equal(budgetStatus([{category:'food',amount:300}],100).remaining,-200);
 assert.throws(()=>budgetStatus([],20000,-2));
});
test('does not mutate baseline data',()=>{
 assert.ok(Object.isFrozen(ORIGINAL_EXPENSES));
 assert.ok(Object.isFrozen(ORIGINAL_EXPENSES[0]));
});

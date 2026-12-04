import {tool} from 'langchain';import {z} from 'zod';
import {totalExpenses,categoryExpenses,expenseBreakdown,budgetStatus} from './domain.js';
function logged(name,callback){return async args=>{console.info(`[tool] ${name} executed`);return JSON.stringify(callback(args));};}
export const expenseTools=[
  tool(logged('get_total_expenses',()=>({total:totalExpenses(),currency:'INR'})),{name:'get_total_expenses',description:'Calculate total spending across all expense records.',schema:z.object({})}),
  tool(logged('get_category_expenses',({category})=>categoryExpenses(category)),{name:'get_category_expenses',description:'Get the recorded amount for one expense category or a not-found result.',schema:z.object({category:z.string().min(1)})}),
  tool(logged('get_expense_breakdown',()=>({categories:expenseBreakdown(),currency:'INR'})),{name:'get_expense_breakdown',description:'Get spending grouped into categories, useful to identify the highest spending and savings opportunities.',schema:z.object({})}),
  tool(logged('get_budget_status',({proposedAmount})=>budgetStatus(undefined,undefined,proposedAmount)),{name:'get_budget_status',description:'Calculate monthly budget, spending, remaining amount and optionally whether proposedAmount (INR) fits in remaining budget.',schema:z.object({proposedAmount:z.number().finite().nonnegative().optional()})})
];

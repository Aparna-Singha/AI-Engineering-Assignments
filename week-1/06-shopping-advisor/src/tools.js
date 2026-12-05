import {tool} from 'langchain';import {z} from 'zod';
import {searchProduct,filterProducts,checkStock,bundleTotal} from './domain.js';
function logged(name,fn){return async args=>{const result=fn(args);console.info(`[tool] ${name} executed args=${JSON.stringify(args)} result=${JSON.stringify(result)}`);return JSON.stringify(result);};}
export const storeTools=[
  tool(logged('search_product',({productName})=>searchProduct(productName)),{name:'search_product',description:'Find matching fictional store products and internal prices by product name.',schema:z.object({productName:z.string().min(1)})}),
  tool(logged('filter_products',data=>filterProducts(data)),{name:'filter_products',description:'Filter store catalogue by required category, optional inclusive maximum price and optional minimum RAM in gigabytes. Always returns stock.',schema:z.object({category:z.string().min(1),maxPrice:z.number().finite().nonnegative().optional(),minRamGB:z.number().int().positive().optional()})}),
  tool(logged('check_stock',({productName})=>checkStock(productName)),{name:'check_stock',description:'Check availability of store products by name.',schema:z.object({productName:z.string().min(1)})}),
  tool(logged('calculate_bundle_total',({items,budget})=>bundleTotal(items,undefined,budget)),{name:'calculate_bundle_total',description:'Calculate deterministic multi-item store prices and check budget and stock; useful for bundle recommendations.',schema:z.object({items:z.array(z.object({productName:z.string().min(1),quantity:z.number().int().positive()})).min(1),budget:z.number().finite().nonnegative().optional()})})
];

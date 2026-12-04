import {test} from 'node:test';import assert from 'node:assert/strict';
import {PRODUCTS,searchProduct,filterProducts,checkStock,bundleTotal} from '../src/domain.js';
test('matches official catalogue and exact/partial lookups',()=>{
 assert.equal(PRODUCTS.length,6);
 assert.equal(searchProduct(' MACBOOK AIR ').products[0].price,90000);
 assert.equal(searchProduct('vivobook').products[0].name,'ASUS Vivobook');
 assert.equal(searchProduct('nonexistent').found,false);
});
test('maxPrice is inclusive and RAM filters exclude missing values',()=>{
 const products=filterProducts({category:'laptop',maxPrice:60000});
 assert.deepEqual(products.map(p=>p.name),['Lenovo IdeaPad','ASUS Vivobook','Dell Inspiron']);
 const selected=filterProducts({category:'laptop',maxPrice:60000,minRamGB:16});
 assert.deepEqual(selected.map(p=>p.name),['ASUS Vivobook','Dell Inspiron']);
 assert.equal(selected[1].stock,0);
 assert.deepEqual(filterProducts({category:'accessories',minRamGB:16}),[]);
 assert.deepEqual(filterProducts({category:'laptop',minRamGB:128}),[]);
});
test('stock lookup discloses unavailable items',()=>{
 assert.equal(checkStock('Dell Inspiron').products[0].available,false);
 assert.equal(checkStock('ASUS Vivobook').products[0].available,true);
});
test('bundle total is deterministic and protects against stock limits',()=>{
 const result=bundleTotal([{productName:'ASUS Vivobook',quantity:1},{productName:'Logitech Mouse',quantity:2}],undefined,60000);
 assert.equal(result.total,58000);assert.equal(result.withinBudget,true);
 assert.throws(()=>bundleTotal([{productName:'Dell Inspiron',quantity:1}]));
 assert.throws(()=>bundleTotal([{productName:'ASUS Vivobook',quantity:6}]));
 assert.throws(()=>filterProducts({category:'laptop',maxPrice:-1}));
});

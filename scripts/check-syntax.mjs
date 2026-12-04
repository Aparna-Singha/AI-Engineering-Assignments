import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
let total=0;
function walk(dir) {
  for (const entry of readdirSync(dir,{withFileTypes:true})) {
    const p=join(dir,entry.name);
    if (entry.isDirectory()) { if (!['node_modules','.git'].includes(entry.name)) walk(p); }
    else if (entry.name.endsWith('.js') || entry.name.endsWith('.mjs')) {
      execFileSync(process.execPath,['--check',p],{stdio:'pipe'});total++;
    }
  }
}
walk('week-1');console.log(`Syntax checked ${total} JavaScript files`);

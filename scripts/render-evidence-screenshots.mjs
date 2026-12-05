import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
const chrome='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const root=process.cwd();
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'week1-evidence-'));
let made=0;
for(const dir of fs.readdirSync('week-1').filter(x=>/^0[1-6]-/.test(x)).sort()){
 const records=JSON.parse(fs.readFileSync(path.join(root,'week-1',dir,'evidence/live-requests.json'))).slice(0,5);
 const collection=JSON.parse(fs.readFileSync(path.join(root,'week-1',dir,'postman/collection.json')));
 const base=collection.variable.find(x=>x.key==='baseUrl').value;
 const out=path.join(root,'week-1',dir,'evidence','screenshots');fs.mkdirSync(out,{recursive:true});
 for(let i=0;i<records.length;i++){
  const x=records[i],item=collection.item.find(y=>y.name===x.scenario),url=x.url||item.request.url.raw.replace('{{baseUrl}}',base);
  const body=JSON.stringify(JSON.parse(x.response),null,2);
  const html=`<!doctype html><html><head><meta charset="utf-8"><style>body{font:18px system-ui;background:#f4f6fa;color:#172337;margin:0;padding:36px}main{background:white;max-width:1400px;margin:auto;padding:32px;border:1px solid #dce2ec;border-radius:12px}h1{font-size:28px;margin:0 0 6px}.note{color:#944d00;background:#fff4dc;padding:12px;margin:18px 0}h2{font-size:21px;margin:24px 0 8px}.meta{color:#52627b}pre{font:16px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;background:#f5f7fa;border:1px solid #dce2ec;border-radius:8px;padding:20px;white-space:pre-wrap;overflow-wrap:anywhere}b.status{color:${x.status===200?'#126b43':'#a53d1b'}}</style></head><body><main><h1>${escape(dir)} · ${escape(x.scenario)}</h1><div class="meta">Recorded ${escape(x.started)} · Evidence record ${i+1} of ${records.length}</div><div class="note">Screenshot of saved live HTTP evidence. Rendered from live-requests.json; this is not a Postman capture or a newly executed request.</div><h2>Request</h2><div><b>POST</b> ${escape(url)}</div><pre>${escape(JSON.stringify(x.request,null,2))}</pre><h2>Response · <b class="status">HTTP ${escape(x.status)}</b></h2><pre>${escape(body)}</pre></main></body></html>`;
  const page=path.join(temp,`${dir}-${i+1}.html`);fs.writeFileSync(page,html);
  const png=path.join(out,`${String(i+1).padStart(2,'0')}-${x.scenario.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')}.png`);
  const run=spawnSync(chrome,['--headless=new','--no-sandbox','--disable-gpu','--hide-scrollbars','--window-size=1600,4500',`--screenshot=${png}`,`file://${page}`],{encoding:'utf8',timeout:30000});
  if(run.status!==0||!fs.existsSync(png))throw new Error(`Screenshot failed: ${dir} ${x.scenario}`);
  made++;
 }
}
fs.rmSync(temp,{recursive:true,force:true});
console.log(`Captured ${made} screenshots of saved live HTTP evidence (not Postman captures).`);

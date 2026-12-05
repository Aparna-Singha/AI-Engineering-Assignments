import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const root = process.cwd();
const dirs = fs.readdirSync('week-1').filter(x => /^0[1-6]-/.test(x)).sort();
const selections = {
  '01': [0, 1, 2, 3, 4, 5, 6, 7],
  '02': [0, 1, 2, 3, 5],
  '03': [0, 1, 2, 3, 5],
  '04': [0, 1, 2, 3, 4],
  '05': [0, 1, 2, 3, 4],
  '06': [0, 1, 2, 3, 4]
};
for (const dir of dirs) {
  if (process.argv.length > 2 && !process.argv.slice(2).some(a => a.split(':')[0] === dir.slice(0, 2))) continue;
  const cwd = path.join(root, 'week-1', dir);
  const evidence = path.join(cwd, 'evidence');
  fs.mkdirSync(evidence, { recursive: true });
  const collection = JSON.parse(fs.readFileSync(path.join(cwd, 'postman/collection.json')));
  const base = collection.variable.find(v => v.key === 'baseUrl').value;
  const port = dir.startsWith('01') ? 3101 : Number(new URL(base).port);
  const server = spawn(process.execPath, ['src/server.js'], { cwd, env: dir.startsWith('01') ? { ...process.env, PORT: String(port) } : process.env, stdio: ['ignore', 'pipe', 'pipe'] });
  let terminal = '';
  for (const stream of [server.stdout, server.stderr]) stream.on('data', chunk => { terminal += chunk.toString(); });
  await new Promise(r => setTimeout(r, 1200));
  const records = [];
  const override = process.argv.slice(2).find(a => a.startsWith(`${dir.slice(0, 2)}:`));
  for (const index of override ? override.split(':')[1].split(',').map(Number) : selections[dir.slice(0, 2)]) {
    const item = collection.item[index];
    const request = JSON.parse(item.request.body.raw);
    const url = item.request.url.raw.replace('{{baseUrl}}', `http://localhost:${port}`);
    const started = new Date().toISOString();
    try {
      const response = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(request), signal: AbortSignal.timeout(90000) });
      const body = await response.text();
      records.push({ scenario: item.name, started, url, status: response.status, request, response: body });
      console.log(dir, item.name, response.status);
    } catch (error) {
      records.push({ scenario: item.name, started, url, request, error: error.message });
      console.log(dir, item.name, error.message);
    }
  }
  server.kill('SIGTERM');
  if (server.exitCode === null) await new Promise(r => server.once('exit', r));
  const envText = fs.readFileSync(path.join(cwd, '.env'), 'utf8');
  const secrets = [...envText.matchAll(/^\s*(?:GOOGLE_API_KEY|GEMINI_API_KEY|TAVILY_API_KEY)\s*=\s*(.+)\s*$/gm)].map(x => x[1].trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);
  for (const secret of secrets) terminal = terminal.replaceAll(secret, '[REDACTED]');
  const recordPath = path.join(evidence, 'live-requests.json');
  const prior = override && fs.existsSync(recordPath) ? JSON.parse(fs.readFileSync(recordPath)) : [];
  const merged = override ? [...prior.map(old => records.find(item => item.scenario === old.scenario) ?? old), ...records.filter(item => !prior.some(old => old.scenario === item.scenario))] : records;
  fs.writeFileSync(recordPath, JSON.stringify(merged, null, 2) + '\n');
  if (Number(dir.slice(0, 2)) >= 3) fs.appendFileSync(path.join(evidence, 'tool-execution.log'), terminal);
}

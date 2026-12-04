import express from 'express';
import { InputError } from './core.js';
/** Builds an independent Express API. Inject a fake responder in HTTP tests. */
export function httpApp({ path, parse, respond }) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));
  app.post(path, async (req, res) => {
    let input;
    try { input = parse(req.body); }
    catch (error) {
      if (error instanceof InputError) return res.status(400).json({ error: error.message });
      throw error;
    }
    try {
      const output = await respond(input);
      if (typeof output !== 'string' || !output.trim()) throw new Error('Empty AI response');
      return res.status(200).json({ response: output.trim() });
    } catch (error) {
      console.error('[upstream]', error?.message || 'Unknown error');
      return res.status(502).json({ error: 'Upstream AI service failed or returned an empty answer' });
    }
  });
  app.use((error, req, res, next) => {
    if (error?.type === 'entity.parse.failed' || error instanceof SyntaxError) {
      return res.status(400).json({ error: 'Malformed JSON request body' });
    }
    if (error?.type === 'entity.too.large') return res.status(413).json({ error: 'Request too large' });
    console.error('[http]', error?.message || 'Unknown error');
    return res.status(500).json({ error: 'Internal server error' });
  });
  return app;
}

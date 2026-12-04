import 'dotenv/config';
export function envModel(){ if (!process.env.GOOGLE_API_KEY || !process.env.GEMINI_MODEL) throw new Error('GOOGLE_API_KEY and GEMINI_MODEL are required');return {apiKey:process.env.GOOGLE_API_KEY, model:process.env.GEMINI_MODEL};}

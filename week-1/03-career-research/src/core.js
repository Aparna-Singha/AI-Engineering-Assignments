/** Pure request validation and AI response extraction; safe to unit test without API keys. */
export class InputError extends Error {
  constructor(message) { super(message); this.name = 'InputError'; }
}
export function objectBody(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new InputError('A JSON object is required');
  return value;
}
export function requiredText(body, field, maxLength = 4000) {
  const value = body[field];
  if (typeof value !== 'string' || !value.trim() || value.length > maxLength) {
    throw new InputError(`${field} must be a non-empty string (max ${maxLength} characters)`);
  }
  return value.trim();
}
export function optionalText(body, field, maxLength = 4000) {
  if (body[field] === undefined) return undefined;
  return requiredText(body, field, maxLength);
}
export function stringList(body, field) {
  const value = body[field];
  if (!Array.isArray(value) || value.length > 100 || value.some(x => typeof x !== 'string' || !x.trim() || x.length > 100)) {
    throw new InputError(`${field} must be an array of non-empty strings`);
  }
  return value.map(x => x.trim());
}
export function positiveInteger(body, field) {
  const value = body[field];
  if (!Number.isSafeInteger(value) || value < 1 || value > 52) throw new InputError(`${field} must be an integer from 1 to 52`);
  return value;
}
export function textContent(content) {
  if (typeof content === 'string') return content.trim();
  if (Array.isArray(content)) return content.filter(p => p?.type === 'text' && typeof p.text === 'string').map(p => p.text).join('\n').trim();
  if (content && typeof content.text === 'string') return content.text.trim();
  return '';
}
export function finalAgentText(state) {
  if (!Array.isArray(state?.messages)) return '';
  const last = [...state.messages].reverse().find(m => {
    const type = typeof m?._getType === 'function' ? m._getType() : (m?.type || m?.role);
    return type === 'ai' || type === 'assistant';
  });
  return textContent(last?.content);
}
export function toolNames(state) {
  if (!Array.isArray(state?.messages)) return [];
  return state.messages.filter(m => {
    const type = typeof m?._getType === 'function' ? m._getType() : (m?.type || m?.role);
    return type === 'tool';
  }).map(m => String(m.name || '')).filter(Boolean);
}
export function logToolTrace(state) {
  for (const name of toolNames(state)) console.info(`[agent-tool] executed=${name}`);
}

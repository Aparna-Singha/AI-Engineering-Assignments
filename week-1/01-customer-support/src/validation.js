import {objectBody, requiredText, InputError} from './core.js';
import {ALLOWED_TONES} from './domain.js';
export function parseRequest(raw) {
 const body=objectBody(raw);
 const customerName=requiredText(body,'customerName',120);
 const complaint=requiredText(body,'complaint');
 const tone=requiredText(body,'tone',32).toLowerCase();
 if(!ALLOWED_TONES.includes(tone))throw new InputError('tone must be professional, friendly or apologetic');
 return {customerName,complaint,tone};
}

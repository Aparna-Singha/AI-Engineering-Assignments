import {tool} from 'langchain';
import {z} from 'zod';
import {lookupUniversity} from './domain.js';
export const universityTool=tool(
  async ({topic})=>{
    console.info('[tool] get_university_information executed');
    return JSON.stringify(lookupUniversity(topic));
  },
  {name:'get_university_information',description:'Lookup verified fictional university policy for attendance, examination, fees, library, assignments or scholarship. For multiple topics, you may call this tool several times.',schema:z.object({topic:z.string().min(1).describe('University policy topic, e.g. fees or examination')})}
);

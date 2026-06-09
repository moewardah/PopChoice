import OpenAI from 'openai';
import { createClient } from '@supabase/supabase-js';

//groq client (transform answer content)
export const groq = new OpenAI({
  baseURL: import.meta.env.VITE_AI_URL,
  apiKey: import.meta.env.VITE_AI_KEY,
  dangerouslyAllowBrowser: true,
});

//jina client (embedding)
export const jina = new OpenAI({
  baseURL: import.meta.env.VITE_JINA_URL,
  apiKey: import.meta.env.VITE_JINA_API_KEY,
  dangerouslyAllowBrowser: true,
});

//supabase client
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_API_KEY;
export const supabase = createClient(supabaseUrl, supabaseKey);

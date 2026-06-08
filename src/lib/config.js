import OpenAI from 'openai';
import { createClient } from '@supabase/supabase-js';

//groq - model: llama-3.3-70b-versatile
const groq = new OpenAI({
  baseURL: import.meta.env.VITE_AI_URL,
  apiKey: import.meta.env.VITE_AI_KEY,
  dangerouslyAllowBrowser: true,
});

//jina embedding
const jina = new OpenAI({
  baseURL: import.meta.env.VITE_JINA_URL,
  apiKey: import.meta.env.VITE_JINA_API_KEY,
  dangerouslyAllowBrowser: true,
});

//supabase client
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_API_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

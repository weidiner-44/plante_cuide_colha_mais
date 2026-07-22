// src/services/supabase.js
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://imjfwzwqontkygkpctys.supabase.co';
// Cole aqui a chave completa que você copiou da aba Publishable key
const SUPABASE_ANON_KEY = 'sb_publishable_UGJ5XZlWqllj9vthfEBJ3w_0ipriBaN'; 

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
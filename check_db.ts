import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
dotenv.config({ path: '.env' });

const supabaseUrl = process.env.VITE_SUPABASE_URL!;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkTable() {
  const { data, error } = await supabase.from('trip_cart').select('*').limit(1);
  if (error) {
    if (error.code === '42P01') {
      console.log('TABLE DOES NOT EXIST');
    } else {
      console.log('ERROR:', error);
    }
  } else {
    console.log('TABLE EXISTS! Columns returned:', data);
  }
}

checkTable();

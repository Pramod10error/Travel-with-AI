import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = "https://ydiqgxyjzdrcsegjcckc.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlkaXFneHlqemRyY3NlZ2pjY2tjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQwNzAyOTcsImV4cCI6MjA4OTY0NjI5N30.RH4nRjGoezSfyajHuBhZRQeVHbISSqZvHouU9ImUaWQ";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

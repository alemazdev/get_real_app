import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://ojzlrqvixqatddqaqyfp.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9qemxycXZpeHFhdGRkcWFxeWZwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU4NTcwODMsImV4cCI6MjA5MTQzMzA4M30.JudJAmIUXICFbVoi4cThhfSsvzRa205ZOoTJFbuRL84';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
export const SUPABASE_URL = 'https://mbygkqetjrkzygmloxga.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_QNN-sfhSKk9vfI3r8ljYkA_-OiKxTnC';
export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

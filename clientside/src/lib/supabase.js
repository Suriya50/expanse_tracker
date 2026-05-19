import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://nvmwujjuthxviqontexv.supabase.co'
const supabaseAnonKey = 'sb_publishable_0Wi6LcIAh3TFCH-cerFIGQ_tOqAnpYV'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
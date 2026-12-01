
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://mxwugtpwsdgjwbjerzkq.supabase.co'
const supabaseKey = 'sb_publishable_bBrRCjrVj-B4wYUXg_g4sA_0n9bLOz9'

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ozkghwjiocyukmptqpdd.supabase.co'
const supabaseKey = 'sb_publishable__PQNcoMUw1rYKxYxZPIqLA_hh0nH53m'

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)
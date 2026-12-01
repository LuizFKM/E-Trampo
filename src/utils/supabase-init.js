import { EXPO_PUBLIC_SUPABASE_URL } from "../../credentials"

import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
    EXPO_PUBLIC_SUPABASE_URL,
    EXPO_PUBLIC_SUPABASE_KEY,
    {
        auth: {
            persistSession: false,
            autoRefreshToken: false,
            detectSessionInUrl: false,
        }
    }
)
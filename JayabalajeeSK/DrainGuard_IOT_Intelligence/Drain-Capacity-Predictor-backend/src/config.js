require("dotenv").config();

module.exports = {
  port: Number(process.env.PORT || 3000),
  useSupabase: String(process.env.USE_SUPABASE).toLowerCase() === "true",
  supabaseUrl: process.env.SUPABASE_URL || "",
  supabaseKey: process.env.SUPABASE_ANON_KEY || ""
};

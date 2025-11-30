import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
dotenv.config();

export const supabase = createClient(
  process.env.https://xqwwceqtonnjftishynx.supabase.co,
  process.env.eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhxd3djZXF0b25uamZ0aXNoeW54Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ0NzcyMDEsImV4cCI6MjA4MDA1MzIwMX0.g9bDigEG9UOdnMwnk2QJadrHWTqrnAT7c2A5hs7y2_I
);

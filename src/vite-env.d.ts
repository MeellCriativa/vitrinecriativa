/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Meta (Facebook) Pixel ID. */
  readonly VITE_META_PIXEL_ID?: string;
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_PUBLISHABLE_KEY?: string;
}

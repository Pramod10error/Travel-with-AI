/**
 * Centralized environment variable access.
 * All VITE_ variables are validated here so the rest of the app
 * gets typed, centralized access rather than scattered import.meta.env calls.
 */

const GEMINI_KEY_PLACEHOLDER = "your_gemini_api_key_here";

export const env = {
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL as string,
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY as string,
  unsplashKey: import.meta.env.VITE_UNSPLASH_ACCESS_KEY as string | undefined,
  geminiKey: import.meta.env.VITE_GEMINI_API_KEY as string | undefined,

  /** Returns true only when a real, non-placeholder Gemini key is present */
  hasGeminiKey(): boolean {
    return (
      !!this.geminiKey &&
      this.geminiKey.trim() !== "" &&
      this.geminiKey !== GEMINI_KEY_PLACEHOLDER
    );
  },

  /** Returns true only when a real Unsplash key is present */
  hasUnsplashKey(): boolean {
    return !!this.unsplashKey && this.unsplashKey.trim() !== "";
  },
} as const;

/** Validates that the two critical Supabase env vars are present at startup */
export function validateEnv(): void {
  const missing: string[] = [];
  if (!env.supabaseUrl) missing.push("VITE_SUPABASE_URL");
  if (!env.supabaseAnonKey) missing.push("VITE_SUPABASE_ANON_KEY");
  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}.\n` +
        "Copy .env.example to .env and fill in the values."
    );
  }
}

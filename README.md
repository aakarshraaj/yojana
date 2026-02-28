<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/b7b7074a-8d8d-49d1-ada5-2d772d3a01a9

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Production Waitlist Storage (Supabase)

Recommended: store leads in Supabase.

1. Create a Supabase project.
2. Run SQL from [supabase/waitlist.sql](supabase/waitlist.sql).
3. Add to your `.env.local`:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `SUPABASE_WAITLIST_TABLE=waitlist` (optional if using default)
4. Restart server: `npm run dev`

If Supabase env vars are missing, the app automatically falls back to local SQLite/JSON storage.

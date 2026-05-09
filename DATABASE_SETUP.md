# 🚀 Database Setup - REQUIRED for Save Trips Feature

## ⚠️ CRITICAL: You MUST do this to enable saving trips!

The save trips feature requires a database table. This takes **less than 5 minutes**.

---

## Quick Setup Steps

### 1️⃣ Open Supabase Dashboard

- Go to https://supabase.com/dashboard
- Select your project
- Look for the project name at the top (should be related to your app)

### 2️⃣ Go to SQL Editor

- On the left sidebar, click **SQL Editor**
- Click **New Query** (blue button)

### 3️⃣ Copy This SQL Code

Copy everything below and paste into the editor:

```sql
-- Create saved_trips table
CREATE TABLE IF NOT EXISTS saved_trips (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  destination TEXT NOT NULL,
  days INTEGER NOT NULL,
  budget TEXT,
  interests TEXT[] DEFAULT '{}',
  travel_style TEXT,
  itinerary JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS saved_trips_user_id_idx ON saved_trips(user_id);
CREATE INDEX IF NOT EXISTS saved_trips_created_at_idx ON saved_trips(created_at DESC);

-- Enable security
ALTER TABLE saved_trips ENABLE ROW LEVEL SECURITY;

-- Security policies
CREATE POLICY "Users can view their own trips"
  ON saved_trips FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can save their own trips"
  ON saved_trips FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own trips"
  ON saved_trips FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own trips"
  ON saved_trips FOR DELETE USING (auth.uid() = user_id);
```

### 4️⃣ Run the SQL

- Click **Run** button (or press `Cmd+Enter` on Mac / `Ctrl+Enter` on Windows)
- Wait for the green checkmark ✅
- You should see: "Query executed successfully"

### 5️⃣ Verify It Worked

- Left sidebar: **Database** → **Tables**
- Look for `saved_trips` in the table list
- Done! ✨

---

## 🎯 That's It!

After these 5 steps, the Save Trip button will work. Go generate an itinerary and save it!

---

## ❌ If You Get an Error...

### "relation "saved_trips" already exists"

✅ **This is GOOD!** The table was already created. Save should work now.

### "Failed to fetch" when clicking Save

Check your `.env` file has:

```
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=ey...
```

Both values must be filled in (not "your_key_here")

### "Permission denied"

- Make sure you're logged into Supabase
- You should be the project owner
- Try logging out and back in

### Still having issues?

1. Press `F12` in your browser
2. Go to **Console** tab
3. Look for red error messages
4. The error message will tell you what's wrong
5. Check the Supabase status: https://status.supabase.com

---

## 📝 What This Creates

A table to store your saved trips with:

- **destination**: Where you're going
- **days**: How many days
- **budget**: Your budget
- **interests**: Activities you selected (Adventure, Beach, Food, etc.)
- **travel_style**: Budget/Mid-Range/Luxury
- **itinerary**: The complete 7-day plan

Each user can only see and edit their own trips (secure!).

---

## 🆘 Still Not Working?

1. **Restart your app**: Stop and restart `npm run dev`
2. **Clear browser cache**: `Ctrl+Shift+Delete` (or `Cmd+Shift+Delete` on Mac)
3. **Check Supabase project**: Make sure it's active and not paused
4. **Verify credentials**: Are your .env values correct?
5. **Try a different browser**: Sometimes cache causes issues

If problems persist, check the browser console (F12) for exact error messages.

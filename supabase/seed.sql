-- ============================================================
-- TripSync AI — Full Database Seed
-- Run this in Supabase Dashboard → SQL Editor → New Query → Run
-- ============================================================

-- ── 1. saved_trips ───────────────────────────────────────────────────────────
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

CREATE INDEX IF NOT EXISTS saved_trips_user_id_idx ON saved_trips(user_id);
CREATE INDEX IF NOT EXISTS saved_trips_created_at_idx ON saved_trips(created_at DESC);

ALTER TABLE saved_trips ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view their own saved trips" ON saved_trips;
DROP POLICY IF EXISTS "Users can insert their own saved trips" ON saved_trips;
DROP POLICY IF EXISTS "Users can update their own saved trips" ON saved_trips;
DROP POLICY IF EXISTS "Users can delete their own saved trips" ON saved_trips;

CREATE POLICY "Users can view their own saved trips"
  ON saved_trips FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own saved trips"
  ON saved_trips FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own saved trips"
  ON saved_trips FOR UPDATE
  USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own saved trips"
  ON saved_trips FOR DELETE USING (auth.uid() = user_id);


-- ── 2. update_updated_at helper function ─────────────────────────────────────
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_saved_trips_updated_at ON saved_trips;
CREATE TRIGGER update_saved_trips_updated_at
  BEFORE UPDATE ON saved_trips
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


-- ── 3. profiles ───────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS profiles_id_idx ON profiles(id);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON profiles;

CREATE POLICY "Users can view their own profile"
  ON profiles FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
  ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Auto-create a profile row when a new user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data ->> 'full_name',
    NEW.raw_user_meta_data ->> 'avatar_url'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();


-- ── 4. travel_profiles (for Find Buddy feature) ───────────────────────────────
CREATE TABLE IF NOT EXISTS travel_profiles (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  destination TEXT NOT NULL,
  travel_dates TEXT,
  interests TEXT[] DEFAULT '{}',
  travel_style TEXT,
  bio TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS travel_profiles_user_id_idx ON travel_profiles(user_id);
CREATE INDEX IF NOT EXISTS travel_profiles_destination_idx ON travel_profiles(destination);
CREATE INDEX IF NOT EXISTS travel_profiles_is_active_idx ON travel_profiles(is_active);

ALTER TABLE travel_profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated users can view active travel profiles" ON travel_profiles;
DROP POLICY IF EXISTS "Users can insert their own travel profiles" ON travel_profiles;
DROP POLICY IF EXISTS "Users can update their own travel profiles" ON travel_profiles;
DROP POLICY IF EXISTS "Users can delete their own travel profiles" ON travel_profiles;

CREATE POLICY "Authenticated users can view active travel profiles"
  ON travel_profiles FOR SELECT TO authenticated USING (is_active = TRUE);

CREATE POLICY "Users can insert their own travel profiles"
  ON travel_profiles FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own travel profiles"
  ON travel_profiles FOR UPDATE
  USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own travel profiles"
  ON travel_profiles FOR DELETE USING (auth.uid() = user_id);

DROP TRIGGER IF EXISTS update_travel_profiles_updated_at ON travel_profiles;
CREATE TRIGGER update_travel_profiles_updated_at
  BEFORE UPDATE ON travel_profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ============================================================
-- Done! ✅ Verify in Database → Tables that you see:
--   • saved_trips
--   • profiles
--   • travel_profiles
-- ============================================================

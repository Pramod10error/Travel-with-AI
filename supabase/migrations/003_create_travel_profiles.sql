-- Create travel_profiles table for the Find Buddy feature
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

-- Indexes for performance
CREATE INDEX IF NOT EXISTS travel_profiles_user_id_idx ON travel_profiles(user_id);
CREATE INDEX IF NOT EXISTS travel_profiles_destination_idx ON travel_profiles(destination);
CREATE INDEX IF NOT EXISTS travel_profiles_is_active_idx ON travel_profiles(is_active);

-- Enable Row Level Security
ALTER TABLE travel_profiles ENABLE ROW LEVEL SECURITY;

-- Anyone authenticated can view active travel profiles (for buddy matching)
CREATE POLICY "Authenticated users can view active travel profiles"
  ON travel_profiles FOR SELECT
  TO authenticated
  USING (is_active = TRUE);

-- Users can insert their own travel profiles
CREATE POLICY "Users can insert their own travel profiles"
  ON travel_profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can update their own travel profiles
CREATE POLICY "Users can update their own travel profiles"
  ON travel_profiles FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Users can delete their own travel profiles
CREATE POLICY "Users can delete their own travel profiles"
  ON travel_profiles FOR DELETE
  USING (auth.uid() = user_id);

-- Trigger to keep updated_at current
DROP TRIGGER IF EXISTS update_travel_profiles_updated_at ON travel_profiles;
CREATE TRIGGER update_travel_profiles_updated_at
  BEFORE UPDATE ON travel_profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

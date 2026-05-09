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

-- Create index for user_id for faster queries
CREATE INDEX IF NOT EXISTS saved_trips_user_id_idx ON saved_trips(user_id);

-- Create index for created_at for sorting
CREATE INDEX IF NOT EXISTS saved_trips_created_at_idx ON saved_trips(created_at DESC);

-- Enable RLS (Row Level Security)
ALTER TABLE saved_trips ENABLE ROW LEVEL SECURITY;

-- Create RLS policy to allow users to see only their own trips
CREATE POLICY "Users can view their own saved trips"
  ON saved_trips FOR SELECT
  USING (auth.uid() = user_id);

-- Create RLS policy to allow users to insert their own trips
CREATE POLICY "Users can insert their own saved trips"
  ON saved_trips FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Create RLS policy to allow users to update their own trips
CREATE POLICY "Users can update their own saved trips"
  ON saved_trips FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create RLS policy to allow users to delete their own trips
CREATE POLICY "Users can delete their own saved trips"
  ON saved_trips FOR DELETE
  USING (auth.uid() = user_id);

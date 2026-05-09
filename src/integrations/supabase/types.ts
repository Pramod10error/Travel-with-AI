export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          updated_at?: string;
        };
      };
      saved_trips: {
        Row: {
          id: number;
          user_id: string;
          destination: string;
          days: number;
          budget: string | null;
          interests: string[] | null;
          travel_style: string | null;
          itinerary: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: never; // GENERATED ALWAYS AS IDENTITY
          user_id: string;
          destination: string;
          days: number;
          budget?: string | null;
          interests?: string[] | null;
          travel_style?: string | null;
          itinerary: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          user_id?: string;
          destination?: string;
          days?: number;
          budget?: string | null;
          interests?: string[] | null;
          travel_style?: string | null;
          itinerary?: Json;
          updated_at?: string;
        };
      };
      travel_profiles: {
        Row: {
          id: number;
          user_id: string;
          destination: string;
          travel_dates: string | null;
          interests: string[] | null;
          travel_style: string | null;
          bio: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: never;
          user_id: string;
          destination: string;
          travel_dates?: string | null;
          interests?: string[] | null;
          travel_style?: string | null;
          bio?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          destination?: string;
          travel_dates?: string | null;
          interests?: string[] | null;
          travel_style?: string | null;
          bio?: string | null;
          is_active?: boolean;
          updated_at?: string;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}

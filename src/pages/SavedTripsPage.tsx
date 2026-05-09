import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Calendar,
  Trash2,
  Eye,
  EyeOff,
  Plane,
  DollarSign,
  Tag,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import type { Database } from "@/integrations/supabase/types";

// Use the typed row from the database definition — id is number (BIGINT)
type SavedTrip = Database["public"]["Tables"]["saved_trips"]["Row"];

const SavedTripsPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [trips, setTrips] = useState<SavedTrip[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTripId, setSelectedTripId] = useState<number | null>(null);
  const [deleting, setDeleting] = useState<number | null>(null);

  useEffect(() => {
    if (user) fetchTrips();
  }, [user]);

  const fetchTrips = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("saved_trips")
      .select("*")
      .eq("user_id", user!.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Fetch trips error:", error);
      // Check if the table simply doesn't exist yet
      if (
        error.code === "PGRST116" ||
        error.message?.includes("relation") ||
        error.message?.includes("does not exist")
      ) {
        toast({
          title: "Database not set up yet",
          description:
            "Run the SQL from supabase/seed.sql in your Supabase dashboard to enable saved trips.",
          variant: "destructive",
        });
      } else {
        toast({ title: "Failed to load trips", variant: "destructive" });
      }
    } else {
      setTrips(data || []);
    }
    setLoading(false);
  };

  const deleteTrip = async (id: number) => {
    setDeleting(id);
    const { error } = await supabase.from("saved_trips").delete().eq("id", id);
    if (error) {
      toast({ title: "Failed to delete trip", variant: "destructive" });
    } else {
      setTrips((prev) => prev.filter((t) => t.id !== id));
      if (selectedTripId === id) setSelectedTripId(null);
      toast({ title: "Trip deleted ✓" });
    }
    setDeleting(null);
  };

  const toggleExpand = (id: number) => {
    setSelectedTripId((prev) => (prev === id ? null : id));
  };

  const selectedTrip = trips.find((t) => t.id === selectedTripId) ?? null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16 section-padding">
        <div className="container mx-auto max-w-4xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Saved <span className="gradient-text">Trips</span>
            </h1>
            <p className="text-muted-foreground">
              Your AI-generated itineraries in one place.
            </p>
          </motion.div>

          {/* Loading skeletons */}
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-card rounded-2xl border border-border p-6 animate-pulse"
                >
                  <div className="h-5 bg-muted rounded w-1/3 mb-3" />
                  <div className="h-4 bg-muted rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : trips.length === 0 ? (
            /* Empty state */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <Plane className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                No saved trips yet
              </h3>
              <p className="text-muted-foreground mb-6">
                Generate an itinerary and save it to see it here.
              </p>
              <Button
                onClick={() => navigate("/planner")}
                className="gradient-bg text-primary-foreground border-0 rounded-xl"
              >
                Plan a Trip
              </Button>
            </motion.div>
          ) : (
            /* Trip list */
            <div className="space-y-4">
              {trips.map((trip, i) => (
                <motion.div
                  key={trip.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  {/* Trip card */}
                  <div className="bg-card rounded-2xl border border-border p-5 flex items-center justify-between hover:shadow-md transition-shadow">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary shrink-0" />
                        {trip.destination}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 mt-1.5 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {trip.days} {trip.days === 1 ? "day" : "days"}
                        </span>
                        {trip.budget && (
                          <span className="flex items-center gap-1">
                            <DollarSign className="h-3.5 w-3.5" />
                            {trip.budget}
                          </span>
                        )}
                        {trip.travel_style && (
                          <span className="flex items-center gap-1">
                            <Tag className="h-3.5 w-3.5" />
                            {trip.travel_style}
                          </span>
                        )}
                        <span className="hidden sm:inline text-xs">
                          {new Date(trip.created_at).toLocaleDateString(
                            undefined,
                            { year: "numeric", month: "short", day: "numeric" }
                          )}
                        </span>
                      </div>
                      {trip.interests && trip.interests.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {trip.interests.map((tag) => (
                            <span
                              key={tag}
                              className="text-[11px] px-2 py-0.5 rounded-md gradient-bg-subtle text-primary font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2 ml-4 shrink-0">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => toggleExpand(trip.id)}
                        className="rounded-lg"
                        aria-label={
                          selectedTripId === trip.id
                            ? "Collapse itinerary"
                            : "View itinerary"
                        }
                      >
                        {selectedTripId === trip.id ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => deleteTrip(trip.id)}
                        disabled={deleting === trip.id}
                        className="rounded-lg text-destructive hover:text-destructive hover:border-destructive"
                        aria-label="Delete trip"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Expanded itinerary view */}
                  <AnimatePresence>
                    {selectedTripId === trip.id && selectedTrip && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-2 bg-card rounded-2xl border border-border p-6">
                          <h3 className="text-lg font-bold text-foreground mb-4">
                            📋 {selectedTrip.destination} —{" "}
                            {selectedTrip.days}-Day Itinerary
                          </h3>

                          {/* Day-wise itinerary */}
                          {Array.isArray(
                            (selectedTrip.itinerary as any)?.itinerary
                          ) && (
                            <div className="space-y-3 mb-6">
                              <p className="text-sm font-semibold text-foreground">
                                🗓️ Day-by-Day Plan
                              </p>
                              {(
                                (selectedTrip.itinerary as any)
                                  .itinerary as any[]
                              ).map((day: any) => (
                                <div
                                  key={day.day}
                                  className="bg-background rounded-xl p-4 border border-border"
                                >
                                  <p className="font-semibold text-foreground text-sm mb-2">
                                    Day {day.day}: {day.title}
                                  </p>
                                  <div className="space-y-1 text-sm text-muted-foreground">
                                    {day.morning && (
                                      <p>
                                        🌅{" "}
                                        <span className="font-medium text-foreground">
                                          Morning:
                                        </span>{" "}
                                        {day.morning}
                                      </p>
                                    )}
                                    {day.afternoon && (
                                      <p>
                                        ☀️{" "}
                                        <span className="font-medium text-foreground">
                                          Afternoon:
                                        </span>{" "}
                                        {day.afternoon}
                                      </p>
                                    )}
                                    {day.evening && (
                                      <p>
                                        🌙{" "}
                                        <span className="font-medium text-foreground">
                                          Evening:
                                        </span>{" "}
                                        {day.evening}
                                      </p>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Budget summary */}
                          {(selectedTrip.itinerary as any)?.budget && (
                            <div className="bg-background rounded-xl p-4 border border-border">
                              <p className="text-sm font-semibold text-foreground mb-2">
                                💰 Budget Summary
                              </p>
                              <div className="space-y-1 text-sm">
                                {Object.entries(
                                  (selectedTrip.itinerary as any).budget
                                ).map(([key, val]) => (
                                  <div
                                    key={key}
                                    className={`flex justify-between ${key === "total" ? "border-t border-border pt-2 font-semibold" : ""}`}
                                  >
                                    <span className="text-muted-foreground capitalize">
                                      {key}
                                    </span>
                                    <span
                                      className={
                                        key === "total"
                                          ? "gradient-text"
                                          : "text-foreground"
                                      }
                                    >
                                      {String(val)}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default SavedTripsPage;

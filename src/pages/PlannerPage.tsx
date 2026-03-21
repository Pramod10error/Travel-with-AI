import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, MapPin, Calendar, DollarSign, Sparkles, ArrowRight, Loader2, Hotel, Utensils, Landmark, Lightbulb, PiggyBank, ChevronDown, ChevronUp, RotateCcw, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

const INTEREST_OPTIONS = ["Culture", "Beach", "Adventure", "Food", "Nature", "Nightlife", "Shopping", "History"];
const TRAVEL_STYLES = ["Budget", "Mid-Range", "Luxury", "Backpacker"];

interface ItineraryDay {
  day: number;
  title: string;
  morning: string;
  afternoon: string;
  evening: string;
}

interface Hotel {
  name: string;
  price: string;
  location: string;
  category: string;
}

interface Restaurant {
  name: string;
  type: string;
  mustTry: string;
}

interface Place {
  name: string;
  category: string;
  description: string;
}

interface BudgetBreakdown {
  hotel: string;
  food: string;
  travel: string;
  activities: string;
  total: string;
}

interface TravelTip {
  title: string;
  description: string;
}

interface ItineraryResult {
  itinerary: ItineraryDay[];
  hotels: Hotel[];
  restaurants: Restaurant[];
  places: Place[];
  budget: BudgetBreakdown;
  tips: TravelTip[];
}

const PlannerPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState("");
  const [budget, setBudget] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [travelStyle, setTravelStyle] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ItineraryResult | null>(null);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    itinerary: true, hotels: true, restaurants: true, places: true, budget: true, tips: true,
  });

  const toggleInterest = (tag: string) => {
    setInterests((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const toggleSection = (key: string) => {
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleGenerate = async () => {
    if (!destination.trim()) {
      toast({ title: "Destination required", description: "Please enter a destination.", variant: "destructive" });
      return;
    }
    if (!days) {
      toast({ title: "Days required", description: "Please enter the number of days.", variant: "destructive" });
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const { data, error } = await supabase.functions.invoke("generate-itinerary", {
        body: {
          destination: destination.trim(),
          days: Number(days),
          budget: budget.trim() || "Flexible",
          interests: interests.length ? interests : ["General"],
          travelStyle: travelStyle || "Mid-Range",
        },
      });

      if (error) throw error;
      setResult(data as ItineraryResult);
      toast({ title: "Itinerary generated! ✨", description: `Your ${days}-day trip to ${destination} is ready.` });
    } catch (err: any) {
      console.error(err);
      toast({ title: "Generation failed", description: err.message || "Something went wrong. Please try again.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16 section-padding">
        <div className="container mx-auto max-w-4xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full gradient-bg-subtle text-primary text-sm font-medium mb-4">
              <Sparkles className="h-4 w-4" /> Powered by Gemini AI
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3">
              Plan your <span className="gradient-text">perfect trip</span>
            </h1>
            <p className="text-muted-foreground">Tell us where you want to go — AI handles the rest.</p>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="bg-card rounded-3xl border border-border p-6 md:p-8 shadow-lg shadow-primary/[0.04]"
          >
            <div className="space-y-5">
              {/* Destination */}
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Destination</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="e.g., Bali, Paris, Manali..."
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>

              {/* Days & Budget */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Days</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={days}
                      onChange={(e) => setDays(e.target.value)}
                      placeholder="5"
                      className="w-full h-11 pl-10 pr-4 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Budget</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                      type="text"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      placeholder="e.g., ₹15,000"
                      className="w-full h-11 pl-10 pr-4 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>
              </div>

              {/* Travel Style */}
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Travel Style</label>
                <div className="flex flex-wrap gap-2">
                  {TRAVEL_STYLES.map((style) => (
                    <button
                      key={style}
                      onClick={() => setTravelStyle(travelStyle === style ? "" : style)}
                      className={`px-3 py-1.5 rounded-lg border text-sm transition-colors active:scale-95 ${
                        travelStyle === style
                          ? "border-primary bg-primary/10 text-primary font-medium"
                          : "border-input text-muted-foreground hover:border-primary hover:text-primary hover:bg-primary/5"
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interests */}
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Interests</label>
                <div className="flex flex-wrap gap-2">
                  {INTEREST_OPTIONS.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => toggleInterest(tag)}
                      className={`px-3 py-1.5 rounded-lg border text-sm transition-colors active:scale-95 ${
                        interests.includes(tag)
                          ? "border-primary bg-primary/10 text-primary font-medium"
                          : "border-input text-muted-foreground hover:border-primary hover:text-primary hover:bg-primary/5"
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Generate Button */}
              <Button
                onClick={handleGenerate}
                disabled={loading}
                className="w-full gradient-bg text-primary-foreground border-0 hover:opacity-90 active:scale-[0.97] transition-all rounded-xl h-12 text-base font-semibold"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...
                  </>
                ) : (
                  <>
                    <Brain className="mr-2 h-4 w-4" /> Generate Itinerary <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </motion.div>

          {/* Loading Skeleton */}
          <AnimatePresence>
            {loading && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-8 space-y-4"
              >
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-card rounded-2xl border border-border p-6 animate-pulse">
                    <div className="h-5 bg-muted rounded w-1/3 mb-4" />
                    <div className="space-y-2">
                      <div className="h-4 bg-muted rounded w-full" />
                      <div className="h-4 bg-muted rounded w-4/5" />
                      <div className="h-4 bg-muted rounded w-2/3" />
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Results */}
          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mt-8 space-y-5"
              >
                {/* Day-wise Itinerary */}
                <ResultSection
                  icon={<Calendar className="h-5 w-5 text-primary" />}
                  title="Day-wise Itinerary"
                  sectionKey="itinerary"
                  expanded={expandedSections.itinerary}
                  onToggle={toggleSection}
                >
                  <div className="space-y-4">
                    {result.itinerary.map((day) => (
                      <motion.div
                        key={day.day}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: day.day * 0.05 }}
                        className="bg-background rounded-xl p-4 border border-border"
                      >
                        <h4 className="font-semibold text-foreground mb-2">
                          🗓️ Day {day.day}: {day.title}
                        </h4>
                        <div className="space-y-1.5 text-sm text-muted-foreground">
                          <p>🌅 <span className="font-medium text-foreground">Morning:</span> {day.morning}</p>
                          <p>☀️ <span className="font-medium text-foreground">Afternoon:</span> {day.afternoon}</p>
                          <p>🌙 <span className="font-medium text-foreground">Evening:</span> {day.evening}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </ResultSection>

                {/* Hotels */}
                <ResultSection
                  icon={<Hotel className="h-5 w-5 text-primary" />}
                  title="Hotel Recommendations"
                  sectionKey="hotels"
                  expanded={expandedSections.hotels}
                  onToggle={toggleSection}
                >
                  <div className="grid sm:grid-cols-2 gap-3">
                    {result.hotels.map((hotel, i) => (
                      <div key={i} className="bg-background rounded-xl p-4 border border-border">
                        <p className="font-semibold text-foreground">{hotel.name}</p>
                        <p className="text-xs text-primary font-medium mt-1">{hotel.category}</p>
                        <p className="text-sm text-muted-foreground mt-1">📍 {hotel.location}</p>
                        <p className="text-sm text-muted-foreground">💰 {hotel.price}/night</p>
                      </div>
                    ))}
                  </div>
                </ResultSection>

                {/* Restaurants */}
                <ResultSection
                  icon={<Utensils className="h-5 w-5 text-primary" />}
                  title="Food & Restaurants"
                  sectionKey="restaurants"
                  expanded={expandedSections.restaurants}
                  onToggle={toggleSection}
                >
                  <div className="grid sm:grid-cols-2 gap-3">
                    {result.restaurants.map((rest, i) => (
                      <div key={i} className="bg-background rounded-xl p-4 border border-border">
                        <p className="font-semibold text-foreground">{rest.name}</p>
                        <p className="text-xs text-accent font-medium mt-1">{rest.type}</p>
                        <p className="text-sm text-muted-foreground mt-1">🍽️ Must try: {rest.mustTry}</p>
                      </div>
                    ))}
                  </div>
                </ResultSection>

                {/* Places */}
                <ResultSection
                  icon={<Landmark className="h-5 w-5 text-primary" />}
                  title="Places to Visit"
                  sectionKey="places"
                  expanded={expandedSections.places}
                  onToggle={toggleSection}
                >
                  <div className="grid sm:grid-cols-2 gap-3">
                    {result.places.map((place, i) => (
                      <div key={i} className="bg-background rounded-xl p-4 border border-border">
                        <p className="font-semibold text-foreground">{place.name}</p>
                        <p className="text-xs text-primary font-medium mt-1">{place.category}</p>
                        <p className="text-sm text-muted-foreground mt-1">{place.description}</p>
                      </div>
                    ))}
                  </div>
                </ResultSection>

                {/* Budget */}
                <ResultSection
                  icon={<PiggyBank className="h-5 w-5 text-primary" />}
                  title="Budget Breakdown"
                  sectionKey="budget"
                  expanded={expandedSections.budget}
                  onToggle={toggleSection}
                >
                  <div className="bg-background rounded-xl p-4 border border-border space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-muted-foreground">🏨 Hotel</span><span className="font-medium text-foreground">{result.budget.hotel}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">🍽️ Food</span><span className="font-medium text-foreground">{result.budget.food}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">🚗 Travel</span><span className="font-medium text-foreground">{result.budget.travel}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">🎟️ Activities</span><span className="font-medium text-foreground">{result.budget.activities}</span></div>
                    <div className="border-t border-border pt-2 flex justify-between font-semibold">
                      <span className="text-foreground">Total</span>
                      <span className="gradient-text">{result.budget.total}</span>
                    </div>
                  </div>
                </ResultSection>

                {/* Tips */}
                <ResultSection
                  icon={<Lightbulb className="h-5 w-5 text-primary" />}
                  title="Travel Tips"
                  sectionKey="tips"
                  expanded={expandedSections.tips}
                  onToggle={toggleSection}
                >
                  <div className="space-y-3">
                    {result.tips.map((tip, i) => (
                      <div key={i} className="bg-background rounded-xl p-4 border border-border">
                        <p className="font-semibold text-foreground text-sm">💡 {tip.title}</p>
                        <p className="text-sm text-muted-foreground mt-1">{tip.description}</p>
                      </div>
                    ))}
                  </div>
                </ResultSection>

                {/* Save & Retry */}
                <div className="flex justify-center gap-3 pt-2">
                  <Button
                    onClick={async () => {
                      if (!user) {
                        toast({ title: "Sign in required", description: "Please log in to save trips.", variant: "destructive" });
                        navigate("/auth");
                        return;
                      }
                      const { error } = await supabase.from("saved_trips").insert({
                        user_id: user.id,
                        destination,
                        days: Number(days),
                        budget,
                        interests,
                        travel_style: travelStyle,
                        itinerary: result,
                      });
                      if (error) {
                        toast({ title: "Save failed", description: error.message, variant: "destructive" });
                      } else {
                        toast({ title: "Trip saved! 📌", description: "View it in your Saved Trips." });
                      }
                    }}
                    className="gradient-bg text-primary-foreground border-0 hover:opacity-90 rounded-xl"
                  >
                    <Save className="mr-2 h-4 w-4" /> Save Trip
                  </Button>
                  <Button variant="outline" onClick={() => { setResult(null); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="rounded-xl">
                    <RotateCcw className="mr-2 h-4 w-4" /> Generate Another
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center text-xs text-muted-foreground mt-5"
          >
            AI-generated plans are suggestions. Always verify local conditions before traveling.
          </motion.p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

/* Collapsible result section */
const ResultSection = ({
  icon,
  title,
  sectionKey,
  expanded,
  onToggle,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  sectionKey: string;
  expanded: boolean;
  onToggle: (key: string) => void;
  children: React.ReactNode;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden"
  >
    <button
      onClick={() => onToggle(sectionKey)}
      className="w-full flex items-center justify-between p-5 hover:bg-muted/30 transition-colors"
    >
      <div className="flex items-center gap-3">
        {icon}
        <span className="font-semibold text-foreground">{title}</span>
      </div>
      {expanded ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
    </button>
    <AnimatePresence>
      {expanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="px-5 pb-5"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

export default PlannerPage;

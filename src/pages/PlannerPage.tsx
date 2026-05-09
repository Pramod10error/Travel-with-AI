import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  MapPin,
  Calendar,
  IndianRupee,
  Sparkles,
  ArrowRight,
  Loader2,
  Hotel,
  Utensils,
  Landmark,
  Lightbulb,
  PiggyBank,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Save,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { useNavigate, useSearchParams } from "react-router-dom";
import { env } from "@/lib/env";

const INTEREST_OPTIONS = [
  "Culture",
  "Beach",
  "Adventure",
  "Food",
  "Nature",
  "Nightlife",
  "Shopping",
  "History",
];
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
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const [destination, setDestination] = useState(
    searchParams.get("destination") ?? ""
  );
  const [days, setDays] = useState("");
  const [budget, setBudget] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [travelStyle, setTravelStyle] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ItineraryResult | null>(null);
  const [expandedSections, setExpandedSections] = useState<
    Record<string, boolean>
  >({
    itinerary: true,
    hotels: true,
    restaurants: true,
    places: true,
    budget: true,
    tips: true,
  });

  const toggleInterest = (tag: string) => {
    setInterests((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  const toggleSection = (key: string) => {
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Generate mock itinerary for demo/testing
  const generateMockItinerary = (
    dest: string,
    numDays: number,
    selectedInterests: string[] = [],
    travelStyleVal: string = "Mid-Range",
  ): ItineraryResult => {
    // Activity suggestions based on interests
    const activityMap: Record<
      string,
      { morning: string[]; afternoon: string[]; evening: string[] }
    > = {
      Culture: {
        morning: [
          "Visit local museums and art galleries",
          "Explore ancient temples and historical sites",
          "Tour cultural heritage monuments",
        ],
        afternoon: [
          "Join guided cultural tours",
          "Visit local craft workshops",
          "Explore traditional architecture",
        ],
        evening: [
          "Attend cultural performances or shows",
          "Visit art galleries",
          "Explore historical neighborhoods",
        ],
      },
      Beach: {
        morning: [
          "Enjoy sunrise at pristine beaches",
          "Swimming and water sports",
          "Beach volleyball and water activities",
        ],
        afternoon: [
          "Snorkeling or diving trips",
          "Relax under beach umbrellas",
          "Try water sports like paddleboarding",
        ],
        evening: [
          "Sunset beach walks",
          "Beach bonfires and BBQ dinners",
          "Beachside cocktails and lounging",
        ],
      },
      Adventure: {
        morning: [
          "Hiking and trekking expeditions",
          "Extreme sports activities",
          "Rock climbing or zip-lining",
        ],
        afternoon: [
          "Mountain biking or trail riding",
          "Paragliding or adventure sports",
          "Jungle exploration tours",
        ],
        evening: [
          "Campfire nights under stars",
          "Adventure storytelling sessions",
          "Night hiking or exploring nature",
        ],
      },
      Food: {
        morning: [
          "Food market tours and tastings",
          "Cooking classes with local chefs",
          "Breakfast at famous local cafes",
        ],
        afternoon: [
          "Street food exploration",
          "Wine or beverage tastings",
          "Restaurant hopping tours",
        ],
        evening: [
          "Fine dining experiences",
          "Food festivals or night markets",
          "Culinary workshops",
        ],
      },
      Nature: {
        morning: [
          "Nature walks in national parks",
          "Bird watching expeditions",
          "Sunrise photography in nature",
        ],
        afternoon: [
          "Wildlife observation",
          "Botanical garden tours",
          "Waterfall hikes and river activities",
        ],
        evening: [
          "Nature documentary viewings",
          "Stargazing sessions",
          "Firefly watching or nocturnal nature tours",
        ],
      },
      Nightlife: {
        morning: [
          "Rest and relax before evening activities",
          "Explore local markets and shops",
          "Spa and wellness treatments",
        ],
        afternoon: [
          "Pre-party activities and refreshment",
          "Shopping and entertainment",
          "Scenic pre-dinner exploration",
        ],
        evening: [
          "Club hopping and dancing",
          "Bar crawls and cocktail nights",
          "Live music venues and night entertainment",
        ],
      },
      Shopping: {
        morning: [
          "Explore shopping malls and boutiques",
          "Local craft and souvenir shopping",
          "Antique markets and flea markets",
        ],
        afternoon: [
          "Designer stores and shopping districts",
          "Traditional bazaars and street markets",
          "Shopping in trendy neighborhoods",
        ],
        evening: [
          "Evening shopping in night markets",
          "Luxury shopping experiences",
          "Local fair and craft exhibitions",
        ],
      },
      History: {
        morning: [
          "Historical site tours",
          "Museum visits and exhibitions",
          "Archaeological site exploration",
        ],
        afternoon: [
          "Expert-guided history tours",
          "Historical archive visits",
          "Heritage building exploration",
        ],
        evening: [
          "Historical evening tours",
          "Heritage talks and lectures",
          "Period-themed dining experiences",
        ],
      },
    };

    // Get diversified activities based on selected interests
    const getActivitiesForDay = (
      dayType: "morning" | "afternoon" | "evening",
    ) => {
      if (selectedInterests.length === 0) {
        const genericActivities = {
          morning:
            "Enjoy breakfast at a local cafe. Visit key attractions in the area.",
          afternoon:
            "Explore museums, markets, or natural sites. Lunch at a recommended restaurant.",
          evening:
            "Relax at your hotel. Dinner at a highly-rated restaurant with local cuisine.",
        };
        return genericActivities[dayType];
      }

      const activities: string[] = [];
      selectedInterests.forEach((interest) => {
        const activity = activityMap[interest]?.[dayType];
        if (activity) {
          activities.push(
            activity[Math.floor(Math.random() * activity.length)],
          );
        }
      });

      if (activities.length === 0) {
        return `Explore ${selectedInterests.join(" and ")} related activities.`;
      }

      return activities.join(". ");
    };

    const destinations: Record<string, any> = {
      bali: {
        hotels: [
          {
            name: "Semara Uluwatu",
            price: "₹8,000/night",
            location: "Uluwatu",
            category: "Luxury",
          },
          {
            name: "Ayana Resort",
            price: "₹7,500/night",
            location: "Jimbaran",
            category: "Luxury",
          },
          {
            name: "The Ritz-Carlton",
            price: "₹9,000/night",
            location: "Nusa Dua",
            category: "Luxury",
          },
          {
            name: "Ubud Haven",
            price: "₹3,500/night",
            location: "Ubud",
            category: "Mid-Range",
          },
          {
            name: "Legian Guest House",
            price: "₹2,500/night",
            location: "Legian",
            category: "Budget",
          },
          {
            name: "Kuta Beach Inn",
            price: "₹2,000/night",
            location: "Kuta",
            category: "Budget",
          },
        ],
        restaurants: [
          {
            name: "Karmakamet",
            type: "Fine Dining",
            mustTry: "Balinese Seafood",
          },
          {
            name: "Mozaic Beach Club",
            type: "Fine Dining",
            mustTry: "Indonesian Fusion",
          },
          { name: "Karsa Kafe", type: "Veg/Non-Veg", mustTry: "Nasi Campur" },
          {
            name: "Warung Bodag Barong",
            type: "Street Food",
            mustTry: "Satay",
          },
          { name: "Made's Cafe", type: "Cafe", mustTry: "Nasi Kuning" },
          { name: "Sayan House", type: "Non-Veg", mustTry: "Grilled Fish" },
        ],
        places: [
          {
            name: "Tanah Lot Temple",
            category: "Top Attraction",
            description: "Iconic seaside temple with stunning sunset views",
          },
          {
            name: "Sacred Monkey Forest Sanctuary",
            category: "Top Attraction",
            description: "Ancient temple surrounded by playful monkeys",
          },
          {
            name: "Mount Batur Trek",
            category: "Adventure",
            description: "Sunrise trek to volcanic peak",
          },
          {
            name: "Tegallalang Rice Terraces",
            category: "Top Attraction",
            description: "Breathtaking emerald rice fields",
          },
          {
            name: "Goa Gajah Elephant Cave",
            category: "Top Attraction",
            description: "Ancient carved cave temple",
          },
          {
            name: "Nusa Penida Island",
            category: "Hidden Gem",
            description: "Pristine beaches and dramatic cliffs",
          },
          {
            name: "Amed Black Sand Beach",
            category: "Hidden Gem",
            description: "Calm waters perfect for snorkeling",
          },
          {
            name: "Ulun Danu Beratan Temple",
            category: "Top Attraction",
            description: "Floating temple on mountain lake",
          },
        ],
      },
      paris: {
        hotels: [
          {
            name: "Ritz Paris",
            price: "₹72,000/night",
            location: "Vendôme",
            category: "Luxury",
          },
          {
            name: "Four Seasons Hotel",
            price: "₹65,000/night",
            location: "Marais",
            category: "Luxury",
          },
          {
            name: "Crillon",
            price: "₹60,000/night",
            location: "Champs-Élysées",
            category: "Luxury",
          },
          {
            name: "Hotel Marais",
            price: "₹22,000/night",
            location: "Marais",
            category: "Mid-Range",
          },
          {
            name: "Hotel Baudelaire",
            price: "₹13,000/night",
            location: "Louvre",
            category: "Budget",
          },
          {
            name: "Young & Happy Hostel",
            price: "₹4,200/night",
            location: "Latin Quarter",
            category: "Budget",
          },
        ],
        restaurants: [
          { name: "Michelin's", type: "Fine Dining", mustTry: "Coq au Vin" },
          {
            name: "Le Jules Verne",
            type: "Fine Dining",
            mustTry: "French Cuisine",
          },
          {
            name: "Cafe de Flore",
            type: "Cafe",
            mustTry: "Croissant & Coffee",
          },
          { name: "L'As du Fallafel", type: "Street Food", mustTry: "Falafel" },
          {
            name: "Bouchon du Vieux Belleville",
            type: "Non-Veg",
            mustTry: "Steak Frites",
          },
          { name: "Angelina", type: "Cafe", mustTry: "Hot Chocolate" },
        ],
        places: [
          {
            name: "Eiffel Tower",
            category: "Top Attraction",
            description: "Iconic iron lattice monument with panoramic views",
          },
          {
            name: "Louvre Museum",
            category: "Top Attraction",
            description: "World's largest art museum",
          },
          {
            name: "Notre-Dame Cathedral",
            category: "Top Attraction",
            description: "Gothic architectural masterpiece",
          },
          {
            name: "Champs-Élysées",
            category: "Top Attraction",
            description: "Famous avenue with shops and cafes",
          },
          {
            name: "Montmartre",
            category: "Top Attraction",
            description: "Artistic neighborhood with Sacré-Cœur basilica",
          },
          {
            name: "Canal Saint-Martin",
            category: "Hidden Gem",
            description: "Charming canal with local vibe",
          },
          {
            name: "Sainte-Chapelle",
            category: "Top Attraction",
            description: "Gothic chapel with stunning stained glass",
          },
          {
            name: "Luxembourg Gardens",
            category: "Top Attraction",
            description: "Beautiful park perfect for strolling",
          },
        ],
      },
    };

    const destKey = dest.toLowerCase();
    const destData = destinations[destKey] || destinations.bali;

    const itinerary: ItineraryDay[] = [];
    for (let i = 1; i <= numDays; i++) {
      // If no interests selected, use generic activities
      if (selectedInterests.length === 0) {
        itinerary.push({
          day: i,
          title: `Day ${i}: ${i === 1 ? "Arrival & Exploration" : i === numDays ? "Departure" : "Discovery"}`,
          morning:
            "Enjoy breakfast at a local cafe. Visit key attractions in the area.",
          afternoon:
            "Explore museums, markets, or natural sites. Lunch at a recommended restaurant.",
          evening:
            "Relax at your hotel. Dinner at a highly-rated restaurant with local cuisine.",
        });
      } else {
        // Build activities by cycling through selected interests
        const interestIndex = (i - 1) % selectedInterests.length;
        const currentInterest = selectedInterests[interestIndex];
        const otherInterests = selectedInterests.filter(
          (_, idx) => idx !== interestIndex,
        );

        // Get primary activity from current interest
        const primaryMorning =
          activityMap[currentInterest]?.morning?.[
            Math.floor(
              Math.random() * activityMap[currentInterest].morning.length,
            )
          ] || "Explore local attractions";

        const primaryAfternoon =
          activityMap[currentInterest]?.afternoon?.[
            Math.floor(
              Math.random() * activityMap[currentInterest].afternoon.length,
            )
          ] || "Visit local sites";

        const primaryEvening =
          activityMap[currentInterest]?.evening?.[
            Math.floor(
              Math.random() * activityMap[currentInterest].evening.length,
            )
          ] || "Relax and dine";

        // Add secondary activities from other interests if available
        let morningText = primaryMorning;
        let afternoonText = primaryAfternoon;
        let eveningText = primaryEvening;

        if (otherInterests.length > 0) {
          const secondaryIdx = Math.floor(
            Math.random() * otherInterests.length,
          );
          const secondaryInterest = otherInterests[secondaryIdx];

          const secondaryMorning =
            activityMap[secondaryInterest]?.morning?.[
              Math.floor(
                Math.random() * activityMap[secondaryInterest].morning.length,
              )
            ];
          if (secondaryMorning)
            morningText += `. Also ${secondaryMorning.toLowerCase()}`;

          const secondaryAfternoon =
            activityMap[secondaryInterest]?.afternoon?.[
              Math.floor(
                Math.random() * activityMap[secondaryInterest].afternoon.length,
              )
            ];
          if (secondaryAfternoon)
            afternoonText += `. Then ${secondaryAfternoon.toLowerCase()}`;

          const secondaryEvening =
            activityMap[secondaryInterest]?.evening?.[
              Math.floor(
                Math.random() * activityMap[secondaryInterest].evening.length,
              )
            ];
          if (secondaryEvening)
            eveningText += `. Follow up with ${secondaryEvening.toLowerCase()}`;
        }

        itinerary.push({
          day: i,
          title: `Day ${i}: ${i === 1 ? "Arrival & Exploration" : i === numDays ? "Departure" : "Adventure"}`,
          morning: morningText,
          afternoon: afternoonText,
          evening: eveningText,
        });
      }
    }

    return {
      itinerary,
      hotels: destData.hotels,
      restaurants: destData.restaurants,
      places: destData.places,
      budget: {
        hotel: `₹${3500 * numDays}`,
        food: `₹${2000 * numDays}`,
        travel: "₹5,000",
        activities: "₹8,000",
        total: `₹${(3500 + 2000) * numDays + 13000}`,
      },
      tips: [
        {
          title: "Best Time to Visit",
          description: "Check weather and season before booking",
        },
        {
          title: "Local Transportation",
          description: "Use public transport or hire local guides",
        },
        {
          title: "Currency Exchange",
          description: "Exchange money at official counters for better rates",
        },
        {
          title: "Travel Insurance",
          description: "Always get comprehensive travel insurance",
        },
      ],
    };
  };

  const handleGenerate = async () => {
    if (!destination.trim()) {
      toast({
        title: "Destination required",
        description: "Please enter a destination.",
        variant: "destructive",
      });
      return;
    }
    if (!days) {
      toast({
        title: "Days required",
        description: "Please enter the number of days.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      // Use real Gemini API if a valid key is set; otherwise use mock data
      if (!env.hasGeminiKey()) {
        console.info("No Gemini API key detected — using mock itinerary generator.");
        await new Promise((resolve) => setTimeout(resolve, 1500));
        const mockResult = generateMockItinerary(
          destination.trim(),
          Number(days),
          interests,
          travelStyle,
        );
        setResult(mockResult);
        toast({
          title: "Itinerary generated! ✨",
          description: `Your ${days}-day trip to ${destination} is ready. (Add VITE_GEMINI_API_KEY to .env for AI-powered plans)`,
        });
        return;
      }

      const apiKey = env.geminiKey!;

      const prompt = `You are a professional travel planner. Generate a detailed travel itinerary as valid JSON (no markdown, no code blocks, just raw JSON).

Destination: ${destination.trim()}
Days: ${Number(days)}
Budget: ${budget.trim() || "Flexible"}
Interests: ${interests.length ? interests.join(", ") : "General"}
Travel Style: ${travelStyle || "Mid-Range"}

Return EXACTLY this JSON structure:
{
  "itinerary": [
    { "day": 1, "title": "Arrival & Exploration", "morning": "...", "afternoon": "...", "evening": "..." }
  ],
  "hotels": [
    { "name": "...", "price": "...", "location": "...", "category": "Budget/Mid-Range/Luxury" }
  ],
  "restaurants": [
    { "name": "...", "type": "Veg/Non-Veg/Street Food/Cafe", "mustTry": "dish name" }
  ],
  "places": [
    { "name": "...", "category": "Top Attraction/Hidden Gem/Nearby", "description": "one line" }
  ],
  "budget": {
    "hotel": "total cost", "food": "total cost", "travel": "total cost", "activities": "total cost", "total": "grand total"
  },
  "tips": [
    { "title": "...", "description": "..." }
  ]
}

Provide ${Number(days)} days in the itinerary, 6 hotels (2 per category), 6 restaurants, 8 places, and 4 tips. Use realistic local names and prices in INR (₹) only. Return ONLY the JSON object.`;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.8,
              topP: 0.95,
              maxOutputTokens: 8192,
            },
          }),
        },
      );

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Gemini API error:", errorData);
        throw new Error(
          errorData.error?.message ||
            `Gemini API error: ${response.statusText}`,
        );
      }

      const data = await response.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!text) {
        throw new Error("No response from Gemini API");
      }

      // Strip markdown/code fences and extract JSON
      const stripped = text
        .replace(/```json[\s\S]*?```/g, "")
        .replace(/```/g, "")
        .trim();
      const jsonMatch = stripped.match(/\{[\s\S]*\}$/);
      const cleanJson = jsonMatch ? jsonMatch[0] : stripped;
      const itinerary = JSON.parse(cleanJson);

      if (!itinerary.itinerary || !Array.isArray(itinerary.itinerary)) {
        throw new Error("Invalid itinerary format received from API");
      }

      setResult(itinerary as ItineraryResult);
      toast({
        title: "Itinerary generated! ✨",
        description: `Your ${days}-day trip to ${destination} is ready.`,
      });
    } catch (err: any) {
      console.error("Itinerary generation error:", err);
      const errorMsg = err.message || "Something went wrong. Please try again.";
      toast({
        title: "Generation failed",
        description: errorMsg,
        variant: "destructive",
      });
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
            <p className="text-muted-foreground">
              Tell us where you want to go — AI handles the rest.
            </p>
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
                <label className="text-sm font-medium text-foreground mb-1.5 block">
                  Destination
                </label>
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
                  <label className="text-sm font-medium text-foreground mb-1.5 block">
                    Days
                  </label>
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
                  <label className="text-sm font-medium text-foreground mb-1.5 block">
                    Budget
                  </label>
                  <div className="relative">
                    <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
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
                <label className="text-sm font-medium text-foreground mb-1.5 block">
                  Travel Style
                </label>
                <div className="flex flex-wrap gap-2">
                  {TRAVEL_STYLES.map((style) => (
                    <button
                      key={style}
                      onClick={() =>
                        setTravelStyle(travelStyle === style ? "" : style)
                      }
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
                <label className="text-sm font-medium text-foreground mb-1.5 block">
                  Interests
                </label>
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
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                    Generating...
                  </>
                ) : (
                  <>
                    <Brain className="mr-2 h-4 w-4" /> Generate Itinerary{" "}
                    <ArrowRight className="ml-2 h-4 w-4" />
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
                  <div
                    key={i}
                    className="bg-card rounded-2xl border border-border p-6 animate-pulse"
                  >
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
                          <p>
                            🌅{" "}
                            <span className="font-medium text-foreground">
                              Morning:
                            </span>{" "}
                            {day.morning}
                          </p>
                          <p>
                            ☀️{" "}
                            <span className="font-medium text-foreground">
                              Afternoon:
                            </span>{" "}
                            {day.afternoon}
                          </p>
                          <p>
                            🌙{" "}
                            <span className="font-medium text-foreground">
                              Evening:
                            </span>{" "}
                            {day.evening}
                          </p>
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
                      <div
                        key={i}
                        className="bg-background rounded-xl p-4 border border-border"
                      >
                        <p className="font-semibold text-foreground">
                          {hotel.name}
                        </p>
                        <p className="text-xs text-primary font-medium mt-1">
                          {hotel.category}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          📍 {hotel.location}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          💰 {hotel.price}/night
                        </p>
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
                      <div
                        key={i}
                        className="bg-background rounded-xl p-4 border border-border"
                      >
                        <p className="font-semibold text-foreground">
                          {rest.name}
                        </p>
                        <p className="text-xs text-accent font-medium mt-1">
                          {rest.type}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          🍽️ Must try: {rest.mustTry}
                        </p>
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
                      <div
                        key={i}
                        className="bg-background rounded-xl p-4 border border-border"
                      >
                        <p className="font-semibold text-foreground">
                          {place.name}
                        </p>
                        <p className="text-xs text-primary font-medium mt-1">
                          {place.category}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          {place.description}
                        </p>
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
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">🏨 Hotel</span>
                      <span className="font-medium text-foreground">
                        {result.budget.hotel}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">🍽️ Food</span>
                      <span className="font-medium text-foreground">
                        {result.budget.food}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">🚗 Travel</span>
                      <span className="font-medium text-foreground">
                        {result.budget.travel}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        🎟️ Activities
                      </span>
                      <span className="font-medium text-foreground">
                        {result.budget.activities}
                      </span>
                    </div>
                    <div className="border-t border-border pt-2 flex justify-between font-semibold">
                      <span className="text-foreground">Total</span>
                      <span className="gradient-text">
                        {result.budget.total}
                      </span>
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
                      <div
                        key={i}
                        className="bg-background rounded-xl p-4 border border-border"
                      >
                        <p className="font-semibold text-foreground text-sm">
                          💡 {tip.title}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          {tip.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </ResultSection>

                {/* Save & Retry */}
                <div className="flex justify-center gap-3 pt-2">
                  <Button
                    onClick={async () => {
                      if (!user) {
                        toast({
                          title: "Sign in required",
                          description: "Please log in to save trips.",
                          variant: "destructive",
                        });
                        navigate("/auth");
                        return;
                      }
                      try {
                        console.log("Attempting to save trip to Supabase...");
                        const { data, error } = await supabase
                          .from("saved_trips")
                          .insert({
                            user_id: user.id,
                            destination: destination.trim(),
                            days: Number(days),
                            budget: budget.trim() || null,
                            interests: interests.length > 0 ? interests : [],
                            travel_style: travelStyle || null,
                            itinerary: result as any,
                          });

                        if (error) {
                          console.error("Supabase error:", error);

                          if (
                            error.code === "PGRST116" ||
                            error.message?.includes("relation") ||
                            error.message?.includes("does not exist")
                          ) {
                            toast({
                              title: "Database table not found",
                              description:
                                "The saved_trips table needs to be created. Follow instructions in DATABASE_SETUP.md in your project root.",
                              variant: "destructive",
                            });
                          } else if (
                            error.message?.includes("Failed to fetch") ||
                            error.message?.includes("fetch")
                          ) {
                            toast({
                              title: "Network error",
                              description:
                                "Check your internet connection and Supabase configuration in .env file.",
                              variant: "destructive",
                            });
                          } else {
                            toast({
                              title: "Save failed",
                              description:
                                error.message || "Unable to save trip",
                              variant: "destructive",
                            });
                          }
                        } else {
                          toast({
                            title: "Trip saved! 📌",
                            description: "View it in your Saved Trips.",
                          });
                          // Clear form after successful save
                          setResult(null);
                        }
                      } catch (err: any) {
                        console.error("Save error:", err);

                        if (err.message?.includes("Failed to fetch")) {
                          toast({
                            title: "Connection failed",
                            description:
                              "Unable to connect to Supabase. Check your internet and environment variables.",
                            variant: "destructive",
                          });
                        } else {
                          toast({
                            title: "Save failed",
                            description:
                              err.message ||
                              "Unable to save trip. Please try again.",
                            variant: "destructive",
                          });
                        }
                      }
                    }}
                    className="gradient-bg text-primary-foreground border-0 hover:opacity-90 rounded-xl"
                  >
                    <Save className="mr-2 h-4 w-4" /> Save Trip
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setResult(null);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="rounded-xl"
                  >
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
            AI-generated plans are suggestions. Always verify local conditions
            before traveling.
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
      {expanded ? (
        <ChevronUp className="h-4 w-4 text-muted-foreground" />
      ) : (
        <ChevronDown className="h-4 w-4 text-muted-foreground" />
      )}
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

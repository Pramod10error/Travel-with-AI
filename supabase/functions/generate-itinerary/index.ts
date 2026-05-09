import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY");
    if (!GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY is not set");
    }

    const { destination, days, budget, interests, travelStyle } =
      await req.json();

    const prompt = `You are a professional travel planner. Generate a detailed travel itinerary as valid JSON (no markdown, no code blocks, just raw JSON).

Destination: ${destination}
Days: ${days}
Budget: ${budget}
Interests: ${interests.join(", ")}
Travel Style: ${travelStyle}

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

Provide ${days} days in the itinerary, 6 hotels (2 per category), 6 restaurants, 8 places, and 4 tips. Use realistic local names and prices in INR (₹) only. Return ONLY the JSON object.`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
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

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", JSON.stringify(data));
      throw new Error(data.error?.message || "Gemini API request failed");
    }

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
      throw new Error("No response from Gemini");
    }

    // Strip markdown/code fences and extract the JSON object if any extra text is included.
    const stripped = text
      .replace(/```json[\s\S]*?```/g, "")
      .replace(/```/g, "")
      .trim();
    const jsonMatch = stripped.match(/\{[\s\S]*\}$/);
    const cleanJson = jsonMatch ? jsonMatch[0] : stripped;
    const itinerary = JSON.parse(cleanJson);

    return new Response(JSON.stringify(itinerary), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error occurred";
    console.error("Error:", errorMessage);

    // Return detailed error for debugging
    const errorResponse = {
      error: errorMessage,
      timestamp: new Date().toISOString(),
      type: "itinerary_generation_failed",
    };

    return new Response(JSON.stringify(errorResponse), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});

export interface BlogPost {
  slug: string;
  category: string;
  tag: string;
  title: string;
  excerpt: string;
  author: string;
  authorRole: string;
  readTime: string;
  date: string;
  emoji: string;
  coverGradient: string;
  content: BlogSection[];
  related: string[]; // slugs
}

export type BlogSection =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "bullet"; items: string[] }
  | { type: "numbered"; items: string[] }
  | { type: "callout"; icon: string; text: string }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "divider" };

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "ai-itinerary-2025",
    category: "AI Travel",
    tag: "Featured",
    title: "How AI is Revolutionising Trip Planning in 2025",
    excerpt: "From natural language prompts to day-by-day itineraries in seconds — how LLMs are making every trip feel hand-crafted.",
    author: "Priya Sharma",
    authorRole: "Head of AI, TripSync",
    readTime: "6 min",
    date: "May 5, 2026",
    emoji: "🤖",
    coverGradient: "from-violet-500/20 via-indigo-500/10 to-sky-500/20",
    related: ["find-buddy-guide", "bali-hidden-gems", "japan-off-season"],
    content: [
      { type: "paragraph", text: "In 2025, planning a trip went from a multi-hour research marathon to a 30-second conversation. Large language models, integrated into platforms like TripSync AI, can now generate complete, personalised day-by-day itineraries based on nothing more than a destination, a duration, and a travel style preference." },
      { type: "heading", text: "What changed?" },
      { type: "paragraph", text: "The breakthrough wasn't the AI models themselves — GPT-4 and Gemini have been around for years. The real revolution was context quality. Modern travel AI systems now pair LLMs with real-time data: live hotel pricing, crowd intelligence, seasonal weather patterns, and transport schedules. The result is an itinerary that doesn't just sound smart — it actually works on the ground." },
      { type: "callout", icon: "💡", text: "TripSync AI uses Google Gemini with a travel-specific prompt chain that understands budget tiers, local transport, opening hours, and walking distances between attractions." },
      { type: "heading", text: "From prompt to itinerary in seconds" },
      { type: "paragraph", text: "Here's what the AI considers when generating your plan:" },
      { type: "bullet", items: [
        "Your destination and number of days",
        "Budget tier (Budget / Mid-Range / Luxury)",
        "Travel interests (Beach, Culture, Food, Adventure, etc.)",
        "Travel style (Slow travel vs. packed schedule)",
        "Local transport availability and typical travel times",
        "Seasonal factors — monsoon, festivals, crowd levels",
      ]},
      { type: "heading", text: "The personalisation layer" },
      { type: "paragraph", text: "Generic itineraries are dead. Nobody wants the same \"Day 1: Eiffel Tower, Day 2: Louvre\" plan that every travel blog has published since 2009. Modern AI itinerary generators use your stated preferences as a constraint — not a suggestion. If you say you hate museums, the AI won't put you in one." },
      { type: "quote", text: "The best AI travel plans feel like they were written by a friend who has been to that place 10 times and knows exactly what to skip.", attribution: "Priya Sharma, TripSync AI" },
      { type: "heading", text: "What AI still can't do" },
      { type: "paragraph", text: "AI isn't omniscient. It doesn't know that a restaurant it recommends closed last month, or that a particular viewpoint has been under renovation. Real travel still requires human judgment — use AI-generated plans as a starting framework, not a bible." },
      { type: "numbered", items: [
        "Always cross-reference hotel recommendations with current reviews",
        "Check attraction opening hours before visiting — they change seasonally",
        "Budget estimates are approximate — factor in a 20% buffer",
        "Local transport details (auto-rickshaw fares, bus routes) change frequently",
      ]},
      { type: "heading", text: "The future: conversational travel planning" },
      { type: "paragraph", text: "The next wave isn't prompt-to-itinerary — it's dialogue. Imagine being able to say 'move the beach day to Tuesday because I want to catch a festival on Saturday' and have the entire plan update intelligently. That's where TripSync AI is headed, and it's closer than you think." },
      { type: "callout", icon: "🚀", text: "Try TripSync AI's planner free — generate a complete itinerary for your next trip in under 30 seconds." },
    ],
  },
  {
    slug: "bali-hidden-gems",
    category: "Destination Guide",
    tag: "Popular",
    title: "Beyond Kuta: Bali's Hidden Gems You Need to Visit",
    excerpt: "Skip the tourist traps. From Sidemen Valley to Lovina's black-sand beaches — the Bali guidebooks don't show you.",
    author: "Arjun Mehta",
    authorRole: "Travel Writer",
    readTime: "8 min",
    date: "May 1, 2026",
    emoji: "🌴",
    coverGradient: "from-emerald-500/20 via-teal-500/10 to-cyan-500/20",
    related: ["japan-off-season", "budget-europe", "ai-itinerary-2025"],
    content: [
      { type: "paragraph", text: "Bali has a Kuta problem. The moment your flight lands in Denpasar, a gravitational pull drags most tourists toward the island's overdeveloped southern coast — and keeps them there for the entire trip. The real Bali, the one that still has rice terraces you'll have to yourself at 6am and fishing villages where nobody is trying to sell you a sarong, starts about 30km north of that circus." },
      { type: "heading", text: "Sidemen Valley — Bali's best-kept secret" },
      { type: "paragraph", text: "Two hours east of Ubud, Sidemen sits in a quiet agricultural valley where Mount Agung rises dramatically behind emerald rice paddies. There are no clubs here, no overpriced smoothie bowls, no digital nomad co-working cafes. Just weaving cooperatives, family-run warungs serving real Balinese food, and some of the most dramatic scenery on the island." },
      { type: "callout", icon: "📍", text: "Stay: Sawah Indah Villas (from ₹3,500/night). Wake up to Mount Agung views from your private rice terrace." },
      { type: "heading", text: "Lovina — black sands and dolphin mornings" },
      { type: "paragraph", text: "Bali's north coast is so different from the south that it feels like a different island. Lovina's volcanic black-sand beaches are calm, the fishing culture is authentic, and sunrise dolphin boat trips (₹600 per person) depart at 5:30am into genuinely wild ocean — not a staged tourist experience." },
      { type: "bullet", items: [
        "Dolphin boats depart at 5:30am — book the night before through your guesthouse",
        "The dolphins are wild and not guaranteed — most mornings you'll see them",
        "Combine with a visit to Singaraja, Bali's former Dutch colonial capital",
        "Try babi guling (spit-roast pork) at local warungs for under ₹200",
      ]},
      { type: "heading", text: "Munduk — waterfall chasing at altitude" },
      { type: "paragraph", text: "At 1,000m elevation, Munduk is cool, misty, and carpeted in clove plantations and coffee groves. Four waterfalls are within walking distance of the village centre. The Munduk Waterfall, Golden Valley Falls, and Twin Waterfall can all be done in a half-day with a local guide for around ₹500." },
      { type: "quote", text: "Munduk smells like cloves and rain. It's the Bali I came here for and almost didn't find.", attribution: "A traveler's review, Google Maps" },
      { type: "heading", text: "Amed — the diver's Bali" },
      { type: "paragraph", text: "The east coast village of Amed is where serious divers and snorkelers come for visibility that can exceed 30 metres. The USAT Liberty shipwreck in nearby Tulamben is one of the world's top dive sites — and you can snorkel directly to it from the beach in shallow water." },
      { type: "heading", text: "Practical tips for off-the-beaten-path Bali" },
      { type: "numbered", items: [
        "Rent a scooter (₹350/day) — these villages aren't on tourist bus routes",
        "Download offline Google Maps before leaving south Bali",
        "Carry cash — ATMs are rare outside Ubud and the south",
        "Learn a handful of Bahasa Indonesia words — it goes a long way in rural areas",
        "Visit in May–June or September — shoulder season with dry weather and fewer tourists",
      ]},
    ],
  },
  {
    slug: "budget-europe",
    category: "Travel Tips",
    tag: "",
    title: "Europe on ₹1.5 Lakh: A Complete Backpacking Budget Guide",
    excerpt: "Flights, hostels, food, transport — a realistic breakdown of 3-week European backpacking from India.",
    author: "Sara Kim",
    authorRole: "Budget Travel Specialist",
    readTime: "10 min",
    date: "Apr 28, 2026",
    emoji: "🎒",
    coverGradient: "from-blue-500/20 via-indigo-500/10 to-purple-500/20",
    related: ["solo-female-safety", "ai-itinerary-2025", "japan-off-season"],
    content: [
      { type: "paragraph", text: "₹1.5 lakh for three weeks in Europe sounds impossible until you break it down properly. I did it in April 2026, covering 6 countries (Portugal, Spain, France, Germany, Czech Republic, Austria) and came back with ₹8,000 in change. Here's exactly how." },
      { type: "heading", text: "The real budget breakdown" },
      { type: "bullet", items: [
        "✈️ Flights (Return BLR–Lisbon via Dubai): ₹38,000 booked 3 months ahead",
        "🛏️ Accommodation (hostels, avg. ₹1,200/night × 21 nights): ₹25,200",
        "🚂 Transport within Europe (Eurail pass, 10-day): ₹22,000",
        "🍕 Food (avg. ₹700/day including one sit-down meal): ₹14,700",
        "🏛️ Attractions and entry fees: ₹8,500",
        "📱 European SIM card (1 month data): ₹1,500",
        "🎫 Visas and travel insurance: ₹12,000",
        "🛍️ Shopping and miscellaneous: ₹20,000",
      ]},
      { type: "callout", icon: "💰", text: "Total: ₹1,41,900 for 3 weeks across 6 European countries. Feasible with the right strategy." },
      { type: "heading", text: "The flight strategy" },
      { type: "paragraph", text: "Fly into one of Europe's budget-friendly entry points — Lisbon, Porto, Athens, or Warsaw. These are consistently cheaper than London, Paris, or Amsterdam. Book 3–4 months ahead. Emirates via Dubai, Qatar via Doha, and Air India direct to various European hubs all offer competitive fares from Indian metros. Use Google Flights' date grid to find the cheapest day to fly." },
      { type: "heading", text: "Accommodation: the hostel tier guide" },
      { type: "numbered", items: [
        "Party hostels (Generator, St Christopher's): Great social scene, dorms from ₹900/night",
        "Boutique hostels (Selina, Wombats): Cleaner, quieter, coworking-friendly, ₹1,200–1,500/night",
        "Couchsurfing: Free, but requires a verified profile and advance planning",
        "Airbnb private rooms: Often cheaper than hostels in Eastern Europe",
      ]},
      { type: "heading", text: "Food: eating well without eating into your budget" },
      { type: "paragraph", text: "The supermarket is your best friend. Lidl and Aldi exist in almost every European country — a solid lunch of bread, cheese, charcuterie, and fruit costs under ₹200. Save restaurant meals for dinner once or twice a week. In Prague, Warsaw, and Lisbon, full restaurant meals cost ₹400–600. Avoid tourist-area restaurants in Paris, Amsterdam, and Zurich." },
      { type: "quote", text: "Eating a Lidl picnic in a Parisian park with the Eiffel Tower in view was genuinely one of the best meals of my trip.", attribution: "Sara Kim" },
      { type: "heading", text: "Transport within Europe" },
      { type: "paragraph", text: "A 10-day Eurail Global Pass (€185 / ~₹17,000 with rail booking fees) covers trains across 33 countries. For budget travel, budget buses (FlixBus, BlaBlaCar Bus) are often 80% cheaper than trains — a Berlin to Prague trip is €5 vs €40 by train. Mix both strategies: FlixBus for long hauls, train for scenic routes worth paying for (Interlaken, Cinque Terre, coastal Portugal)." },
      { type: "heading", text: "Countries ranked by budget-friendliness" },
      { type: "numbered", items: [
        "🇵🇱 Poland — cheapest in Europe: Warsaw is extraordinary value",
        "🇨🇿 Czech Republic — Prague is cheap if you avoid the tourist centre",
        "🇵🇹 Portugal — Lisbon and Porto are still affordable vs. Western Europe",
        "🇪🇸 Spain — cheaper than France; Granada, Seville excellent value",
        "🇩🇪 Germany — Munich is expensive; Berlin is surprisingly affordable",
        "🇫🇷 France — Paris is brutal on budgets; Lyon and the south are manageable",
      ]},
    ],
  },
  {
    slug: "solo-female-safety",
    category: "Safety",
    tag: "",
    title: "Solo Female Travel: A Practical Safety Playbook for 2026",
    excerpt: "Real, actionable tips — accommodation, transport, local customs, and digital security for solo women travelers.",
    author: "Mia Nakamura",
    authorRole: "Solo Travel Advocate",
    readTime: "7 min",
    date: "Apr 22, 2026",
    emoji: "✈️",
    coverGradient: "from-rose-500/20 via-pink-500/10 to-orange-500/20",
    related: ["budget-europe", "bali-hidden-gems", "find-buddy-guide"],
    content: [
      { type: "paragraph", text: "I've solo-traveled to 34 countries as a woman. The most common question I get is 'aren't you scared?' The honest answer: sometimes, yes. But the fear is almost always manageable with preparation, and the alternative — staying home — is far worse than any moment of discomfort I've experienced on the road." },
      { type: "callout", icon: "❤️", text: "This guide is for women of all experience levels — from first solo trip nerves to seasoned traveler refinements." },
      { type: "heading", text: "Before you leave: the preparation layer" },
      { type: "numbered", items: [
        "Research destination-specific safety: Numbeo.com gives city-level safety scores; solo female travel Reddit threads give real, current ground truth",
        "Share your exact itinerary with at least two trusted people at home",
        "Purchase travel insurance that covers emergency evacuation",
        "Save the local embassy number and nearest hospital to your phone",
        "Set up a check-in schedule — text a contact daily, even just an emoji",
      ]},
      { type: "heading", text: "Accommodation choices that matter" },
      { type: "paragraph", text: "Not all accommodation is equal for solo female travelers. Female-only dorm rooms in hostels are genuinely safer and often create the best travel friendships. When choosing hotels, request a room not on the ground floor and away from stairwells. Always check that door locks work and windows can't be opened from outside before settling in." },
      { type: "bullet", items: [
        "Female dorms at reputable hostels (Generator, Selina, Zostel) are consistently recommended",
        "Read recent female-solo reviews on Hostelworld specifically",
        "Arrive at new accommodation before dark when possible",
        "Trust your gut — if a room feels wrong, ask to change or leave",
      ]},
      { type: "heading", text: "Transport: the moments that matter most" },
      { type: "paragraph", text: "Most safety incidents for solo female travelers happen during transport — taxis, overnight trains, intercity buses. Use Uber, Bolt, or local equivalents over unmarked taxis. Share your live location with a contact when taking any ride alone at night. For overnight trains in South and Southeast Asia, book a berth in a mixed or women's compartment, not a private cabin." },
      { type: "quote", text: "The best safety tool I carry isn't pepper spray. It's a fully charged phone with Google Maps downloaded offline and my emergency contacts pinned.", attribution: "Mia Nakamura" },
      { type: "heading", text: "Digital security on the road" },
      { type: "bullet", items: [
        "Use a VPN on all public Wi-Fi — cafes, hotels, airports",
        "Enable two-factor authentication on banking and email before you travel",
        "Use Apple Pay/Google Pay instead of your physical card where possible",
        "Keep a scan of your passport in your email drafts (not cloud storage)",
        "Use an RFID-blocking wallet to prevent card skimming",
      ]},
      { type: "heading", text: "The social layer: reading situations" },
      { type: "paragraph", text: "Being confident and purposeful in your movement is the single biggest deterrent to being targeted. Walk like you know where you're going — even if you're checking Maps every 30 seconds. Make eye contact where culturally appropriate. Dress in a way that matches local customs in conservative areas — not to avoid blame, but because it genuinely reduces friction and makes your experience better." },
      { type: "callout", icon: "🤝", text: "Use TripSync AI's Find Buddy feature to connect with other travelers at your destination — solo doesn't have to mean alone every minute." },
    ],
  },
  {
    slug: "find-buddy-guide",
    category: "TripSync Features",
    tag: "",
    title: "How to Find the Perfect Travel Buddy Using TripSync AI",
    excerpt: "A walkthrough of our buddy-matching algorithm — how interests, dates, and style surface your ideal companion.",
    author: "TripSync Team",
    authorRole: "Product Team",
    readTime: "4 min",
    date: "Apr 18, 2026",
    emoji: "👯",
    coverGradient: "from-amber-500/20 via-orange-500/10 to-yellow-500/20",
    related: ["solo-female-safety", "ai-itinerary-2025", "bali-hidden-gems"],
    content: [
      { type: "paragraph", text: "Traveling with the right companion can transform a good trip into a great one. But finding that person — someone with matching destinations, dates, budget, and travel style — used to be left to chance. TripSync AI's Find Buddy feature changes that." },
      { type: "heading", text: "How the matching works" },
      { type: "paragraph", text: "When you create a travel profile, you share: your destination, travel dates, travel style (Budget / Mid-Range / Luxury), and interests (Beach, Adventure, Food, Culture, etc.). The platform surfaces other active profiles heading to the same destination with overlapping dates. Profiles with matching interests appear higher in the feed." },
      { type: "callout", icon: "🔍", text: "Matching is based on: destination overlap + date overlap + travel style alignment + shared interests. No black-box algorithm — what you see is what gets matched." },
      { type: "heading", text: "Creating a great travel profile" },
      { type: "numbered", items: [
        "Be specific about your destination — 'Bali (Ubud area)' is better than just 'Bali'",
        "Include realistic dates with some flexibility built in",
        "Choose the travel style that matches your actual spending — honesty prevents awkward mismatches",
        "Select 3–5 interests that genuinely drive your travel decisions",
        "Write a bio that gives a sense of your personality and what kind of travel companion you'd be",
      ]},
      { type: "heading", text: "Connecting safely" },
      { type: "paragraph", text: "Before meeting someone from the platform in person, we recommend a video call or voice call first. Meet initially in a public place. Share your plans with someone at home. Trust your instincts — if a conversation feels off, it's okay to disengage at any point." },
      { type: "heading", text: "Success stories" },
      { type: "quote", text: "I found my Bali travel buddy through TripSync two weeks before my trip. We're now planning our second trip together to Japan.", attribution: "A TripSync user, April 2026" },
      { type: "paragraph", text: "The Find Buddy feature works best when profiles are active and complete. Create yours today — there's someone heading to your destination right now who'd love to meet you." },
      { type: "callout", icon: "❤️", text: "Find Buddy is free for all TripSync AI users. Sign up and create your travel profile in under 2 minutes." },
    ],
  },
  {
    slug: "japan-off-season",
    category: "Destination Guide",
    tag: "",
    title: "Why Off-Season Japan is the Best Japan",
    excerpt: "Fewer crowds, lower prices, and just as scenic. The case for visiting Japan in September or November.",
    author: "Liam O'Brien",
    authorRole: "Japan Travel Expert",
    readTime: "5 min",
    date: "Apr 12, 2026",
    emoji: "🏯",
    coverGradient: "from-red-500/20 via-orange-500/10 to-pink-500/20",
    related: ["bali-hidden-gems", "budget-europe", "ai-itinerary-2025"],
    content: [
      { type: "paragraph", text: "Japan has two tourism peaks that have become almost unbearable: cherry blossom season (late March–April) and the Golden Week holiday period (late April–early May). During these windows, Kyoto's Philosopher's Path is so packed you can barely walk, hotel prices double, and the famous bamboo grove in Arashiyama feels more like a Tokyo rush-hour subway than a forest. There's a better way." },
      { type: "heading", text: "The case for September" },
      { type: "paragraph", text: "September is Japan's best-kept travel secret. The summer humidity breaks by mid-September, temperatures settle into the comfortable 22–27°C range, and the country's typhoon season — while real — concentrates mostly in August. The result: fewer tourists, lower accommodation prices, and a Japan that feels more like a real country than a theme park." },
      { type: "bullet", items: [
        "Obon festival ends in mid-August — September feels relaxed by comparison",
        "Autumn colour (koyo) begins appearing in Hokkaido in late September",
        "Accommodation prices 30–40% lower than March–April peak",
        "Fewer tourists means better photos at every major sight",
        "Onsen ryokan prices drop significantly — perfect for a Japanese inn experience",
      ]},
      { type: "heading", text: "The case for November" },
      { type: "paragraph", text: "November is arguably Japan's most beautiful month. Autumn foliage (koyo) peaks across the country in a cascade from north to south — Hokkaido peaks in October, Tohoku in late October, Kyoto in mid-to-late November. The colours — gold, crimson, and copper against ancient temple architecture — rival cherry blossom season in sheer beauty, with far fewer crowds." },
      { type: "callout", icon: "🍂", text: "Kyoto koyo peak is typically November 15–30. Eikan-do, Tofuku-ji, and the Arashiyama bamboo grove are spectacular. Book accommodation by September." },
      { type: "heading", text: "What you miss in off-season" },
      { type: "paragraph", text: "Honesty matters: off-season Japan isn't perfect. Cherry blossoms are obviously absent. Some outdoor festivals won't be running. November nights in Kyoto and Tokyo are cold (8–12°C), so pack layers. A few mountain hiking trails close for winter from November onwards." },
      { type: "heading", text: "Practical off-season tips" },
      { type: "numbered", items: [
        "Book Shinkansen (bullet train) seats in advance — they sell out during foliage weekends",
        "Ryokan (traditional inn) prices are lower but still book 4–6 weeks ahead for popular ones",
        "Pack a packable down jacket for November evenings — it gets cold quickly",
        "Use IC cards (Suica, Pasmo) for all public transport — no cash needed",
        "Google Maps Japan is excellent and works offline — download your region before arriving",
      ]},
      { type: "quote", text: "I visited Kyoto in November for the fourth time and it was still the most beautiful place I've ever seen. Just bring a warm layer.", attribution: "Liam O'Brien" },
    ],
  },
];

export const getPostBySlug = (slug: string): BlogPost | undefined =>
  BLOG_POSTS.find((p) => p.slug === slug);

export const getRelatedPosts = (post: BlogPost): BlogPost[] =>
  post.related
    .map((slug) => BLOG_POSTS.find((p) => p.slug === slug))
    .filter((p): p is BlogPost => p !== undefined);

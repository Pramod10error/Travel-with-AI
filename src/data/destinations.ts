import goaImg from "@/assets/dest-goa.jpg";
import baliImg from "@/assets/dest-bali.jpg";
import manaliImg from "@/assets/dest-manali.jpg";
import parisImg from "@/assets/dest-paris.jpg";
import { DESTINATION_CARDS } from "./destinationCards";

export interface Destination {
  slug: string;
  name: string;
  country: string;
  continent: string;
  rating: number;
  desc: string;
  longDesc: string;
  img: string;
  budget: { min: string; max: string; label: string };
  bestTime: string;
  weather: string;
  language: string;
  currency: string;
  highlights: string[];
  activities: { icon: string; name: string; desc: string }[];
  hotels: { name: string; category: "Budget" | "Mid-Range" | "Luxury"; price: string; location: string }[];
  tips: string[];
  tags: string[];
}

export const destinations: Destination[] = [
  {
    slug: "goa",
    name: "Goa",
    country: "India",
    continent: "Asia",
    rating: 4.7,
    desc: "Sun-kissed beaches, vibrant nightlife, and Portuguese heritage.",
    longDesc:
      "Goa is India's smallest state and its most visited destination — a paradise of golden beaches, swaying palms, and a unique Indo-Portuguese culture. From the lively sands of Baga to the serene shores of Palolem, and from 16th-century Baroque churches to spice plantations, Goa offers something for every traveler.",
    img: goaImg,
    budget: { min: "₹8,000", max: "₹15,000", label: "₹8K–15K" },
    bestTime: "November – February",
    weather: "26–32°C in season; humid monsoon Jun–Sep",
    language: "Konkani, English, Hindi",
    currency: "Indian Rupee (₹)",
    highlights: [
      "Basilica of Bom Jesus — UNESCO World Heritage church",
      "Dudhsagar Waterfalls — spectacular 4-tier cascade",
      "Anjuna Flea Market — hippie-era bazaar every Wednesday",
      "Fort Aguada — Portuguese sea-fort with lighthouse",
      "Spice Plantation tours in Ponda",
    ],
    activities: [
      { icon: "🏄", name: "Water Sports", desc: "Parasailing, jet-skiing, banana boat rides at Baga Beach" },
      { icon: "🛵", name: "Scooter Rides", desc: "Explore hidden beaches and villages on a rented scooter" },
      { icon: "🐬", name: "Dolphin Cruise", desc: "Sunrise dolphin-spotting boat tours from Candolim" },
      { icon: "🌅", name: "Sunset Cruises", desc: "Mandovi River sunset cruises with live Goan music" },
      { icon: "🍤", name: "Food Tours", desc: "Taste prawn balchão, fish curry rice, and bebinca" },
      { icon: "⛪", name: "Heritage Walk", desc: "Old Goa churches and Fontainhas Latin Quarter" },
    ],
    hotels: [
      { name: "Taj Exotica Resort", category: "Luxury", price: "₹12,000/night", location: "Benaulim Beach" },
      { name: "W Goa", category: "Luxury", price: "₹14,000/night", location: "Vagator" },
      { name: "Lemon Tree Amarante", category: "Mid-Range", price: "₹4,500/night", location: "Candolim" },
      { name: "Alila Diwa Goa", category: "Mid-Range", price: "₹5,500/night", location: "Majorda" },
      { name: "Zostel Goa", category: "Budget", price: "₹800/night", location: "Palolem" },
      { name: "The Goa Hostel", category: "Budget", price: "₹1,200/night", location: "Anjuna" },
    ],
    tips: [
      "Book accommodation 3 months ahead for Dec–Jan peak season.",
      "Rent a scooter (₹300–500/day) — it's the best way to get around.",
      "Carry cash; many beach shacks don't accept cards.",
      "Avoid swimming in flagged zones during monsoon.",
    ],
    tags: ["Beach", "Nightlife", "Culture", "Food", "History"],
  },
  {
    slug: "bali",
    name: "Bali",
    country: "Indonesia",
    continent: "Asia",
    rating: 4.9,
    desc: "Terraced rice fields, ancient temples, and surf-ready coastlines.",
    longDesc:
      "Bali is the world's most iconic tropical island — a place where Hindu spirituality, lush rice terraces, world-class surfing, and vibrant arts collide. From the cultural heart of Ubud to the cliff-top temples of Uluwatu and the volcanic sunrise of Mount Batur, Bali delivers experiences that stay with you forever.",
    img: baliImg,
    budget: { min: "₹42,000", max: "₹75,000", label: "₹42K–75K" },
    bestTime: "April – October (dry season)",
    weather: "26–30°C; dry Apr–Oct, wet Nov–Mar",
    language: "Balinese, Indonesian, English",
    currency: "Indonesian Rupiah (IDR)",
    highlights: [
      "Tanah Lot — iconic sea temple at sunset",
      "Tegallalang Rice Terraces — UNESCO-listed green cascades",
      "Mount Batur Sunrise Trek — active volcano at 1,717m",
      "Sacred Monkey Forest, Ubud — ancient temple sanctuary",
      "Uluwatu Kecak Fire Dance at sunset",
    ],
    activities: [
      { icon: "🌊", name: "Surfing", desc: "World-class breaks at Kuta, Canggu, and Padang Padang" },
      { icon: "🤿", name: "Snorkeling & Diving", desc: "Crystal waters off Nusa Penida and Amed" },
      { icon: "🧘", name: "Yoga & Wellness", desc: "World-renowned retreat centers in Ubud" },
      { icon: "🏍️", name: "Rice Terrace Cycling", desc: "Sunrise cycling tours through Ubud villages" },
      { icon: "🗿", name: "Temple Hopping", desc: "Besakih, Pura Lempuyang, and Tirta Empul" },
      { icon: "🎨", name: "Craft Workshops", desc: "Silver jewelry, batik, and wood-carving classes" },
    ],
    hotels: [
      { name: "Four Seasons Sayan", category: "Luxury", price: "₹35,000/night", location: "Ubud" },
      { name: "Ayana Resort & Spa", category: "Luxury", price: "₹28,000/night", location: "Jimbaran" },
      { name: "Komaneka at Bisma", category: "Mid-Range", price: "₹9,000/night", location: "Ubud" },
      { name: "The Layar Seminyak", category: "Mid-Range", price: "₹8,500/night", location: "Seminyak" },
      { name: "Puri Garden Hotel", category: "Budget", price: "₹2,000/night", location: "Kuta" },
      { name: "Canggu Surf Hostel", category: "Budget", price: "₹1,500/night", location: "Canggu" },
    ],
    tips: [
      "Dress respectfully at temples — sarongs are provided at entrances.",
      "Negotiate prices at markets; starting offers are often 3× the fair price.",
      "Hire a private driver for ~₹2,500/day for flexible sightseeing.",
      "Book Nusa Penida fast boats in advance during peak season.",
    ],
    tags: ["Beach", "Culture", "Adventure", "Nature", "Wellness"],
  },
  {
    slug: "manali",
    name: "Manali",
    country: "India",
    continent: "Asia",
    rating: 4.6,
    desc: "Snow-capped peaks, pine forests, and adventure sports paradise.",
    longDesc:
      "Nestled at 2,050m in the Beas River Valley, Manali is the gateway to the Himalayan high-altitude world. The town blends charming Kullu Valley culture with year-round adventure — skiing in Solang Valley, trekking to Hampta Pass, riding the world's highest motorable road to Khardung La, and exploring ancient Hadimba Temple.",
    img: manaliImg,
    budget: { min: "₹6,000", max: "₹12,000", label: "₹6K–12K" },
    bestTime: "October–June (avoid heavy snow Dec–Jan)",
    weather: "2–15°C in winter; 10–25°C in summer",
    language: "Hindi, Kulvi, English",
    currency: "Indian Rupee (₹)",
    highlights: [
      "Rohtang Pass — snow-capped pass at 3,978m",
      "Solang Valley — skiing, zorbing, and paragliding",
      "Hadimba Devi Temple — ancient forest temple from 1553",
      "Hampta Pass Trek — stunning trans-Himalayan crossing",
      "Old Manali — cafes, apple orchards, and the Manu Temple",
    ],
    activities: [
      { icon: "🎿", name: "Skiing", desc: "Beginner to expert slopes at Solang Valley (Jan–Mar)" },
      { icon: "🪂", name: "Paragliding", desc: "Tandem flights over the Beas Valley with mountain views" },
      { icon: "🏕️", name: "Camping", desc: "Riverside and snow camping near Solang & Sissu" },
      { icon: "🏔️", name: "Trekking", desc: "Hampta Pass, Bhrigu Lake, and Chandrakhani Pass treks" },
      { icon: "🚵", name: "Mountain Biking", desc: "Manali to Leh bike expeditions (June–September)" },
      { icon: "🌿", name: "Manikaran Hot Springs", desc: "Healing sulphurous springs in the Parvati Valley" },
    ],
    hotels: [
      { name: "Span Resort & Spa", category: "Luxury", price: "₹8,000/night", location: "Kullu-Manali Highway" },
      { name: "Solang Valley Resort", category: "Luxury", price: "₹7,500/night", location: "Solang" },
      { name: "Snow Valley Resorts", category: "Mid-Range", price: "₹3,500/night", location: "Manali" },
      { name: "Hotel Rohtang View", category: "Mid-Range", price: "₹2,800/night", location: "Manali" },
      { name: "Zostel Manali", category: "Budget", price: "₹700/night", location: "Old Manali" },
      { name: "Backpacker Panda", category: "Budget", price: "₹600/night", location: "Old Manali" },
    ],
    tips: [
      "Carry altitude sickness medication (Diamox) if heading above 3,000m.",
      "Book Rohtang Pass permits online; only 1,200 vehicles allowed daily.",
      "Pack layers — temperatures can drop sharply at night even in summer.",
      "Hire local guides for treks; trails can be icy and unmarked.",
    ],
    tags: ["Adventure", "Nature", "Trekking", "Snow", "History"],
  },
  {
    slug: "paris",
    name: "Paris",
    country: "France",
    continent: "Europe",
    rating: 4.8,
    desc: "Timeless art, romantic boulevards, and world-class cuisine.",
    longDesc:
      "Paris is the city that invented romance, haute couture, and the modern museum. From the iron lattice of the Eiffel Tower to the Gothic majesty of Notre-Dame, from Louvre's infinite galleries to the tree-lined Champs-Élysées, every arrondissement reveals a different facet of Europe's most celebrated city.",
    img: parisImg,
    budget: { min: "₹72,000", max: "₹1,35,000", label: "₹72K–1.35L" },
    bestTime: "April–June, September–October",
    weather: "15–25°C spring/autumn; 5–8°C winter",
    language: "French (English widely spoken in tourist areas)",
    currency: "Euro (€)",
    highlights: [
      "Eiffel Tower — panoramic views from 276m at the top",
      "Louvre Museum — home to the Mona Lisa and 38,000 artworks",
      "Notre-Dame Cathedral — Gothic masterpiece under restoration",
      "Versailles — royal palace and gardens 30 min from Paris",
      "Montmartre — artistic hilltop village with Sacré-Cœur",
    ],
    activities: [
      { icon: "🗼", name: "Eiffel Tower Visit", desc: "Climb or take the lift to the summit for city views" },
      { icon: "🚤", name: "Seine River Cruise", desc: "Day and evening Bateaux Mouches boat tours" },
      { icon: "🍷", name: "Wine & Cheese Tour", desc: "Guided tasting in Saint-Germain wine caves" },
      { icon: "🎨", name: "Museum Hopping", desc: "Louvre, Musée d'Orsay, Pompidou, and Orangerie" },
      { icon: "🥐", name: "Café Culture", desc: "Morning croissant and café au lait at a sidewalk bistro" },
      { icon: "🛍️", name: "Shopping", desc: "Le Marais boutiques, Galeries Lafayette, and flea markets" },
    ],
    hotels: [
      { name: "Ritz Paris", category: "Luxury", price: "₹60,000/night", location: "Place Vendôme" },
      { name: "Four Seasons George V", category: "Luxury", price: "₹55,000/night", location: "Champs-Élysées" },
      { name: "Hotel du Petit Moulin", category: "Mid-Range", price: "₹14,000/night", location: "Le Marais" },
      { name: "Hotel Monge", category: "Mid-Range", price: "₹11,000/night", location: "Latin Quarter" },
      { name: "Generator Paris", category: "Budget", price: "₹3,500/night", location: "Canal Saint-Martin" },
      { name: "St Christopher's Inn", category: "Budget", price: "₹2,800/night", location: "Gare du Nord" },
    ],
    tips: [
      "Buy a Paris Museum Pass for skip-the-line access to 50+ sites.",
      "Use the Métro — it's fast, cheap, and covers the whole city.",
      "Greet shopkeepers with 'Bonjour' — a little French goes a long way.",
      "Pre-book Eiffel Tower tickets online to avoid 2–3 hour queues.",
    ],
    tags: ["Culture", "History", "Food", "Shopping", "Romance"],
  },
  {
    slug: "kyoto",
    name: "Kyoto",
    country: "Japan",
    continent: "Asia",
    rating: 4.8,
    desc: "Ancient temples, bamboo forests, and refined kaiseki cuisine.",
    longDesc:
      "Kyoto served as Japan's imperial capital for over a millennium, preserving more than 1,600 Buddhist temples, 400 Shinto shrines, and 17 UNESCO World Heritage sites within a single city. From the golden pavilion of Kinkaku-ji to the vermillion torii gates of Fushimi Inari and the silent bamboo groves of Arashiyama, Kyoto is the soul of traditional Japan.",
    img: parisImg,
    budget: { min: "₹62,000", max: "₹1,24,000", label: "₹62K–1.24L" },
    bestTime: "March–May (cherry blossoms), October–November (foliage)",
    weather: "15–22°C spring/autumn; 4–8°C winter",
    language: "Japanese (English signage in tourist areas)",
    currency: "Japanese Yen (¥)",
    highlights: [
      "Fushimi Inari Taisha — 10,000 vermillion torii gates",
      "Kinkaku-ji (Golden Pavilion) — iconic gilded Zen temple",
      "Arashiyama Bamboo Grove — ethereal forest walk",
      "Gion District — geisha neighborhood with machiya townhouses",
      "Nishiki Market — Kyoto's '5-block kitchen' food market",
    ],
    activities: [
      { icon: "🏯", name: "Temple Exploration", desc: "Visit Ryoan-ji zen garden and Kiyomizu-dera hillside temple" },
      { icon: "🍵", name: "Tea Ceremony", desc: "Traditional matcha tea ceremony in a machiya teahouse" },
      { icon: "👘", name: "Kimono Rental", desc: "Stroll Gion in a rented kimono with professional styling" },
      { icon: "🚲", name: "Cycling Tour", desc: "Bike the philosopher's path during cherry blossom season" },
      { icon: "🥢", name: "Kaiseki Dining", desc: "Multi-course traditional Japanese haute cuisine experience" },
      { icon: "🌸", name: "Sakura Picnic", desc: "Cherry blossom viewing (hanami) at Maruyama Park" },
    ],
    hotels: [
      { name: "Aman Kyoto", category: "Luxury", price: "₹55,000/night", location: "Kita-ku" },
      { name: "The Ritz-Carlton Kyoto", category: "Luxury", price: "₹48,000/night", location: "Kamogawa" },
      { name: "Hotel Granvia Kyoto", category: "Mid-Range", price: "₹10,000/night", location: "Kyoto Station" },
      { name: "Dormy Inn Kyoto", category: "Mid-Range", price: "₹8,000/night", location: "Shijo" },
      { name: "Hana Hostel", category: "Budget", price: "₹2,500/night", location: "Gion" },
      { name: "K's House Kyoto", category: "Budget", price: "₹2,000/night", location: "Higashiyama" },
    ],
    tips: [
      "Book accommodation 6+ months ahead for cherry blossom (late March–April).",
      "Get a Kyoto City Bus pass (¥700/day) for unlimited rides.",
      "Visit popular temples at opening time (6–7am) to beat the crowds.",
      "Cash is king in Kyoto — many temples and restaurants don't take cards.",
    ],
    tags: ["Culture", "History", "Nature", "Food", "Wellness"],
  },
  {
    slug: "dubai",
    name: "Dubai",
    country: "UAE",
    continent: "Middle East",
    rating: 4.5,
    desc: "Iconic skyscrapers, luxury malls, and desert adventures.",
    longDesc:
      "Dubai is a city of extremes — where Bedouin desert culture meets hyper-modern architecture. Home to the world's tallest building, the largest mall, and an indoor ski slope in the middle of the desert, Dubai delivers spectacle at every turn. Yet beyond the glitter, traditional souks, dhow cruises, and dune bashing experiences reveal its Arabian soul.",
    img: goaImg,
    budget: { min: "₹75,000", max: "₹1,50,000", label: "₹75K–1.5L" },
    bestTime: "November – March",
    weather: "22–30°C Nov–Mar; 38–45°C Jun–Sep",
    language: "Arabic (English universally spoken)",
    currency: "UAE Dirham (AED)",
    highlights: [
      "Burj Khalifa — world's tallest building at 828m",
      "Palm Jumeirah — man-made palm island with luxury hotels",
      "Dubai Creek & Gold Souk — historic trading heart of Dubai",
      "Desert Safari — dune bashing, camel rides, and stargazing",
      "Dubai Frame — giant picture frame with panoramic views",
    ],
    activities: [
      { icon: "🏙️", name: "Burj Khalifa Observation", desc: "Sunset views from At the Top on floors 124 or 148" },
      { icon: "🐪", name: "Desert Safari", desc: "Evening dune bashing, camel riding, and BBQ dinner" },
      { icon: "🛥️", name: "Dhow Cruise", desc: "Traditional wooden dhow dinner cruise on Dubai Creek" },
      { icon: "🏊", name: "Aquaventure Waterpark", desc: "Record-breaking water slides at Atlantis The Palm" },
      { icon: "🛍️", name: "Mall of the Emirates", desc: "Shop, dine, and ski at the world-famous indoor ski slope" },
      { icon: "🌅", name: "Abra Ride", desc: "Wooden water taxi across the historic Dubai Creek" },
    ],
    hotels: [
      { name: "Burj Al Arab", category: "Luxury", price: "₹95,000/night", location: "Jumeirah Beach" },
      { name: "Atlantis The Palm", category: "Luxury", price: "₹40,000/night", location: "Palm Jumeirah" },
      { name: "JW Marriott Marina", category: "Mid-Range", price: "₹12,000/night", location: "Dubai Marina" },
      { name: "Rove Downtown", category: "Mid-Range", price: "₹8,000/night", location: "Downtown Dubai" },
      { name: "Zabeel House The Greens", category: "Budget", price: "₹5,500/night", location: "The Greens" },
      { name: "Ibis Dubai Mall of the Emirates", category: "Budget", price: "₹4,000/night", location: "Al Barsha" },
    ],
    tips: [
      "Dress modestly in malls, souks, and public areas.",
      "Alcohol is only served in licensed hotel restaurants and bars.",
      "Download Careem or Uber — taxis are metered and reliable.",
      "Avoid July–August: it's extremely hot and humid (feels like 50°C+).",
    ],
    tags: ["Luxury", "Shopping", "Adventure", "Culture", "Architecture"],
  },
  {
    slug: "barcelona",
    name: "Barcelona",
    country: "Spain",
    continent: "Europe",
    rating: 4.7,
    desc: "Gaudí architecture, tapas culture, and lively Mediterranean beaches.",
    longDesc:
      "Barcelona is Spain's most creative city — a place where art nouveau buildings erupt from city blocks, beaches meet bustling streets, and world-class restaurants serve avant-garde Catalan cuisine. Antoni Gaudí's fingerprints are everywhere: from the soaring Sagrada Família to the surreal Park Güell and the candy-coloured Casa Batlló.",
    img: manaliImg,
    budget: { min: "₹60,000", max: "₹1,11,000", label: "₹60K–1.11L" },
    bestTime: "May–June, September–October",
    weather: "20–28°C spring/summer; 10–15°C winter",
    language: "Catalan, Spanish, English",
    currency: "Euro (€)",
    highlights: [
      "Sagrada Família — Gaudí's unfinished basilica masterpiece",
      "Park Güell — mosaic-tiled terraces and gingerbread gatehouses",
      "Las Ramblas — Barcelona's famous tree-lined pedestrian boulevard",
      "Gothic Quarter — medieval labyrinth of narrow lanes",
      "Camp Nou — legendary FC Barcelona stadium tour",
    ],
    activities: [
      { icon: "🏛️", name: "Gaudí Architecture Tour", desc: "Casa Batlló, Casa Milà, Sagrada Família in one day" },
      { icon: "🏖️", name: "Barceloneta Beach", desc: "Mediterranean swimming, volleyball, and beach bars" },
      { icon: "🍷", name: "Tapas & Wine Crawl", desc: "El Born and Barceloneta pintxos bar crawl" },
      { icon: "⚽", name: "FC Barcelona Match", desc: "Watch a match at iconic Camp Nou stadium" },
      { icon: "🚡", name: "Montjuïc Cable Car", desc: "Aerial views over the city and port" },
      { icon: "🛍️", name: "Mercat de la Boqueria", desc: "Europe's most vibrant food market on Las Ramblas" },
    ],
    hotels: [
      { name: "Hotel Arts Barcelona", category: "Luxury", price: "₹28,000/night", location: "Barceloneta" },
      { name: "W Barcelona", category: "Luxury", price: "₹25,000/night", location: "Port Olímpic" },
      { name: "Hotel 1898", category: "Mid-Range", price: "₹9,500/night", location: "Las Ramblas" },
      { name: "Catalonia Catedral", category: "Mid-Range", price: "₹7,500/night", location: "Gothic Quarter" },
      { name: "Sant Jordi Hostel Arago", category: "Budget", price: "₹2,500/night", location: "Eixample" },
      { name: "Kabul Party Hostel", category: "Budget", price: "₹2,000/night", location: "Gothic Quarter" },
    ],
    tips: [
      "Book Sagrada Família tickets online weeks in advance — it sells out.",
      "Beware pickpockets on Las Ramblas; use a front-facing money belt.",
      "Lunch (2–4pm) is the main meal; many restaurants close for siesta.",
      "Use the T-Casual 10-trip metro card — far cheaper than single fares.",
    ],
    tags: ["Culture", "Architecture", "Beach", "Food", "Nightlife"],
  },
  {
    slug: "santorini",
    name: "Santorini",
    country: "Greece",
    continent: "Europe",
    rating: 4.9,
    desc: "Whitewashed villages, volcanic cliffs, and legendary sunset views.",
    longDesc:
      "Santorini is arguably the most photogenic island on Earth — a crescent of volcanic cliffs draped in sugar-cube white houses and sky-blue domed churches, plunging into the cobalt-blue Aegean. Formed by one of history's largest volcanic eruptions, the island's dramatic caldera, unique black-sand beaches, and legendary Oia sunsets make it a once-in-a-lifetime destination.",
    img: baliImg,
    budget: { min: "₹73,000", max: "₹1,38,000", label: "₹73K–1.38L" },
    bestTime: "April–June, September–October",
    weather: "22–28°C summer; 10–16°C spring/autumn",
    language: "Greek (English widely spoken)",
    currency: "Euro (€)",
    highlights: [
      "Oia Sunset — world's most photographed sunset view",
      "Caldera Boat Tour — volcanic hot springs and sea caves",
      "Akrotiri Archaeological Site — Minoan Bronze Age city",
      "Red Beach & Black Beach — unique volcanic sand beaches",
      "Fira to Oia Caldera Walk — 10km clifftop trail",
    ],
    activities: [
      { icon: "🌅", name: "Oia Sunset Watch", desc: "Arrive 2 hours early for a prime spot in the castle ruins" },
      { icon: "⛵", name: "Caldera Cruise", desc: "Catamaran sail around the volcano with BBQ on board" },
      { icon: "🍷", name: "Wine Tasting", desc: "Assyrtiko white wine tasting at Santo Wines with caldera views" },
      { icon: "🏊", name: "Hot Springs Swim", desc: "Soak in natural geothermal hot springs off Nea Kameni" },
      { icon: "🏛️", name: "Akrotiri Ruins", desc: "Walk through a perfectly preserved Minoan prehistoric city" },
      { icon: "🚴", name: "ATV Exploration", desc: "Rent an ATV to explore the island's wineries and beaches" },
    ],
    hotels: [
      { name: "Katikies Hotel", category: "Luxury", price: "₹55,000/night", location: "Oia" },
      { name: "Grace Hotel Santorini", category: "Luxury", price: "₹48,000/night", location: "Imerovigli" },
      { name: "Astra Suites", category: "Mid-Range", price: "₹18,000/night", location: "Imerovigli" },
      { name: "Caldera View Studios", category: "Mid-Range", price: "₹12,000/night", location: "Fira" },
      { name: "Santorini Hostel", category: "Budget", price: "₹4,500/night", location: "Fira" },
      { name: "Anna Studios", category: "Budget", price: "₹5,000/night", location: "Perissa" },
    ],
    tips: [
      "Visit in shoulder season (May or September) — fewer crowds, lower prices.",
      "Book sunset-view restaurants in Oia weeks ahead.",
      "The cable car from Fira to the port gets crowded — the 587 steps are faster.",
      "Rent an ATV (€25–35/day) — buses run infrequently to remote beaches.",
    ],
    tags: ["Romance", "Beach", "History", "Food", "Photography"],
  },
];

export const getDestinationBySlug = (slug: string): Destination | undefined => {
  const normalizedSlug = slug.toLowerCase();
  
  // 1. Check if we have rich static data for this destination
  const found = destinations.find((d) => d.slug.toLowerCase() === normalizedSlug);
  if (found) return found;

  // 2. Fallback: Generate destination details dynamically from Explore cards
  const card = DESTINATION_CARDS.find((d) => d.slug.toLowerCase() === normalizedSlug);
  if (!card) return undefined;

  // Auto-generate realistic details based on the basic card info
  return {
    slug: card.slug,
    name: card.name,
    country: card.country,
    continent: card.continent,
    rating: card.rating,
    desc: card.desc,
    longDesc: `Welcome to ${card.name}, a spectacular destination in ${card.country}. Known for its breathtaking landscapes and vibrant culture, ${card.name} offers an unforgettable experience for every traveler. ${card.desc}`,
    img: card.image || `https://source.unsplash.com/featured/600x360/?${card.name.replace(/\s+/g, ',')},travel`,
    budget: { min: card.budget.min, max: card.budget.max, label: card.budget.label },
    bestTime: "Year-round",
    weather: "Check local forecast",
    language: "Local Language",
    currency: "INR (₹) / Local",
    highlights: [
      `Explore the beautiful landscapes of ${card.name}`,
      "Experience the vibrant local culture and cuisine",
      "Visit iconic landmarks and hidden gems",
      "Enjoy premium hospitality and guided tours"
    ],
    activities: [
      { icon: "📸", name: "Sightseeing", desc: `Guided tours of ${card.name}'s best spots` },
      { icon: "🍽️", name: "Local Cuisine", desc: "Taste authentic traditional flavors" },
      { icon: "🚶", name: "Cultural Walk", desc: "Explore historic neighborhoods and markets" },
      { icon: "🌅", name: "Sunset Views", desc: "Relax and watch the sunset from a premium viewpoint" }
    ],
    hotels: [
      { name: `Premium Resort ${card.name}`, category: "Luxury", price: "₹25,000/night", location: "City Center" },
      { name: `Boutique Hotel ${card.name}`, category: "Mid-Range", price: "₹8,500/night", location: "Downtown" },
      { name: `Backpacker Hostel ${card.name}`, category: "Budget", price: "₹1,500/night", location: "Suburbs" }
    ],
    tips: [
      "Book your accommodations well in advance.",
      "Try to learn a few basic words in the local language.",
      "Always carry some local currency for small purchases.",
      "Respect local customs and traditions."
    ],
    tags: card.tags,
  };
};

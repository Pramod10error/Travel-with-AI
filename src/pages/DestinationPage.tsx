import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin,
  Star,
  Clock,
  Thermometer,
  Globe,
  DollarSign,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Hotel,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { getDestinationBySlug } from "@/data/destinations";
import { DESTINATION_CARDS } from "@/data/destinationCards";

// ── Animation helpers ────────────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20, filter: "blur(4px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const CATEGORY_COLORS: Record<string, string> = {
  Budget: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  "Mid-Range": "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  Luxury: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
};

const DestinationPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const destination = slug ? getDestinationBySlug(slug) : undefined;

  // ── Loading / Not-found states ────────────────────────────────────────────
  if (!slug) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center text-center section-padding py-32">
          <p className="text-6xl mb-6">🗺️</p>
          <h1 className="text-2xl font-bold text-foreground mb-3">No destination specified</h1>
          <p className="text-muted-foreground mb-8">Please select a destination from the Explore page.</p>
          <Button asChild className="gradient-bg text-primary-foreground border-0 rounded-xl">
            <Link to="/explore">Browse destinations</Link>
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center text-center section-padding py-32">
          <p className="text-6xl mb-6">😕</p>
          <h1 className="text-2xl font-bold text-foreground mb-3">Destination not found</h1>
          <p className="text-muted-foreground mb-2">
            We couldn't find a destination for <strong>"{slug}"</strong>.
          </p>
          <p className="text-muted-foreground mb-8">It may have been removed or the URL is incorrect.</p>
          <div className="flex gap-3 flex-wrap justify-center">
            <Button variant="outline" onClick={() => navigate(-1)} className="rounded-xl">
              <ArrowLeft className="mr-2 h-4 w-4" /> Go back
            </Button>
            <Button asChild className="gradient-bg text-primary-foreground border-0 rounded-xl">
              <Link to="/explore">Browse all destinations</Link>
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Related destinations (same continent, excluding current)
  const relatedCards = DESTINATION_CARDS
    .filter((d) => d.slug !== destination.slug && d.continent === destination.continent)
    .slice(0, 3);
  
  const related = relatedCards.map((card) => getDestinationBySlug(card.slug)!);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ── Hero Image ──────────────────────────────────────────────────────── */}
      <div className="relative h-[55vh] min-h-[380px] max-h-[600px] overflow-hidden">
        <img
          src={destination.img}
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/30 to-transparent" />

        {/* Back button */}
        <motion.button
          {...fadeUp(0.1)}
          onClick={() => navigate(-1)}
          className="absolute top-24 left-4 sm:left-8 flex items-center gap-2 px-4 py-2 rounded-xl bg-background/70 backdrop-blur-md border border-border text-sm font-medium text-foreground hover:bg-background/90 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </motion.button>

        {/* Hero text */}
        <div className="absolute bottom-0 left-0 right-0 section-padding pb-8">
          <div className="container mx-auto max-w-5xl">
            <motion.div {...fadeUp(0.15)} className="flex items-center gap-2 text-sm text-white/75 mb-2">
              <MapPin className="h-4 w-4" />
              <span>{destination.country} · {destination.continent}</span>
            </motion.div>
            <motion.h1
              {...fadeUp(0.2)}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-3"
            >
              {destination.name}
            </motion.h1>
            <motion.div {...fadeUp(0.25)} className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 backdrop-blur-md text-white text-sm font-medium">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {destination.rating}
              </div>
              {destination.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-md text-white/85 text-xs font-medium border border-white/20"
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Content ─────────────────────────────────────────────────────────── */}
      <div className="container mx-auto max-w-5xl section-padding py-10">

        {/* Quick info bar */}
        <motion.div
          {...fadeUp(0.1)}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10"
        >
          {[
            { icon: <DollarSign className="h-4 w-4 text-primary" />, label: "Budget", value: destination.budget.label },
            { icon: <Clock className="h-4 w-4 text-primary" />, label: "Best Time", value: destination.bestTime },
            { icon: <Thermometer className="h-4 w-4 text-primary" />, label: "Weather", value: destination.weather },
            { icon: <Globe className="h-4 w-4 text-primary" />, label: "Currency", value: destination.currency },
          ].map((info) => (
            <div
              key={info.label}
              className="bg-card border border-border rounded-2xl p-4 flex flex-col gap-1.5"
            >
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
                {info.icon} {info.label}
              </div>
              <p className="text-sm font-semibold text-foreground leading-tight">{info.value}</p>
            </div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* ── Left column (main content) ─────────────────────────────────── */}
          <div className="lg:col-span-2 space-y-8">

            {/* About */}
            <motion.section {...fadeUp(0.15)}>
              <h2 className="text-xl font-bold text-foreground mb-3">About {destination.name}</h2>
              <p className="text-muted-foreground leading-relaxed">{destination.longDesc}</p>
            </motion.section>

            {/* Trip Highlights */}
            <motion.section {...fadeUp(0.2)}>
              <h2 className="text-xl font-bold text-foreground mb-4">
                ✨ Trip Highlights
              </h2>
              <ul className="space-y-2.5">
                {destination.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </motion.section>

            {/* Activities */}
            <motion.section {...fadeUp(0.25)}>
              <h2 className="text-xl font-bold text-foreground mb-4">🎯 Top Activities</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {destination.activities.map((a) => (
                  <div
                    key={a.name}
                    className="bg-card border border-border rounded-2xl p-4 hover:shadow-md hover:shadow-primary/[0.05] transition-shadow"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xl">{a.icon}</span>
                      <p className="font-semibold text-foreground text-sm">{a.name}</p>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{a.desc}</p>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Hotels */}
            <motion.section {...fadeUp(0.3)}>
              <h2 className="text-xl font-bold text-foreground mb-4">
                <Hotel className="inline h-5 w-5 mr-1.5 text-primary" />
                Where to Stay
              </h2>
              <div className="space-y-2.5">
                {destination.hotels.map((hotel) => (
                  <div
                    key={hotel.name}
                    className="bg-card border border-border rounded-2xl p-4 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-foreground text-sm truncate">{hotel.name}</p>
                      <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {hotel.location}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`text-[11px] font-medium px-2 py-0.5 rounded-md ${CATEGORY_COLORS[hotel.category]}`}
                      >
                        {hotel.category}
                      </span>
                      <span className="text-sm font-semibold text-primary whitespace-nowrap">
                        {hotel.price}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          </div>

          {/* ── Right column (sidebar) ─────────────────────────────────────── */}
          <div className="space-y-5">

            {/* Plan CTA */}
            <motion.div
              {...fadeUp(0.2)}
              className="bg-card border border-border rounded-2xl p-5 sticky top-24"
            >
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-primary mb-3 px-2 py-1 rounded-lg gradient-bg-subtle">
                <Sparkles className="h-3.5 w-3.5" /> AI-Powered Planning
              </div>
              <h3 className="text-base font-bold text-foreground mb-1">
                Ready to visit {destination.name}?
              </h3>
              <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
                Let our AI generate a personalised day-by-day itinerary, hotel recommendations, and budget breakdown in seconds.
              </p>
              <Button
                asChild
                className="w-full gradient-bg text-primary-foreground border-0 hover:opacity-90 active:scale-[0.97] transition-all rounded-xl text-sm font-semibold"
              >
                <Link to={`/planner?destination=${encodeURIComponent(destination.name)}`}>
                  Plan this trip <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>

            {/* Travel Tips */}
            <motion.div {...fadeUp(0.3)} className="bg-card border border-border rounded-2xl p-5">
              <h3 className="text-base font-bold text-foreground mb-3 flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-amber-500" /> Travel Tips
              </h3>
              <ul className="space-y-3">
                {destination.tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-muted-foreground leading-relaxed">
                    <span className="text-primary font-bold mt-0.5 shrink-0">{i + 1}.</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Budget Breakdown */}
            <motion.div {...fadeUp(0.35)} className="bg-card border border-border rounded-2xl p-5">
              <h3 className="text-base font-bold text-foreground mb-3">
                💰 Budget Range
              </h3>
              <div className="flex items-end justify-between mb-2">
                <span className="text-xs text-muted-foreground">Estimated per person (5–7 days)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                  <div className="gradient-bg h-2 rounded-full w-2/3" />
                </div>
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-sm font-semibold text-foreground">{destination.budget.min}</span>
                <span className="text-sm font-semibold gradient-text">{destination.budget.max}</span>
              </div>
              <p className="text-[11px] text-muted-foreground mt-2">
                Includes accommodation, food & local travel. Flights not included.
              </p>
            </motion.div>
          </div>
        </div>

        {/* ── Related Destinations ─────────────────────────────────────────── */}
        {related.length > 0 && (
          <motion.section {...fadeUp(0.35)} className="mt-14">
            <h2 className="text-xl font-bold text-foreground mb-6">
              More in {destination.continent}
            </h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {related.map((d) => (
                <Link
                  key={d.slug}
                  to={`/destination/${d.slug}`}
                  className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl hover:shadow-primary/[0.06] transition-all duration-300"
                >
                  <div className="relative h-36 overflow-hidden">
                    <img
                      src={d.img}
                      alt={d.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-2.5 right-2.5 flex items-center gap-1 px-2 py-1 rounded-lg bg-foreground/60 backdrop-blur-md text-white text-xs font-medium">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" /> {d.rating}
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mb-1">
                      <MapPin className="h-3 w-3" /> {d.country}
                    </p>
                    <h3 className="font-semibold text-foreground mb-1">{d.name}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{d.desc}</p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xs font-semibold text-primary">{d.budget.label}</span>
                      <span className="text-xs font-medium text-primary flex items-center gap-1 group-hover:gap-2 transition-all">
                        Explore <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.section>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default DestinationPage;

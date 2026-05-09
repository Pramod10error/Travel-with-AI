import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, MapPin, Star, ArrowRight, SlidersHorizontal,
  X, TrendingUp, ChevronDown, Globe2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import {
  DESTINATION_CARDS, CONTINENTS, ALL_TAGS, BUDGET_RANGES,
  type DestinationCard,
} from "@/data/destinationCards";

const PAGE_SIZE = 15;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16, filter: "blur(4px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const SORT_OPTIONS = [
  { value: "rating", label: "Top rated" },
  { value: "budget-asc", label: "Budget: Low → High" },
  { value: "budget-desc", label: "Budget: High → Low" },
  { value: "name", label: "A → Z" },
];

const DestCard = ({ dest, idx }: { dest: DestinationCard; idx: number }) => {
  const [imgError, setImgError] = useState(false);
  return (
  <motion.div
    {...fadeUp(Math.min(idx % PAGE_SIZE, 8) * 0.04)}
    layout
  >
    <Link
      to={`/destination/${dest.slug}`}
      className="group flex flex-col bg-card rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-primary/[0.08] border border-transparent hover:border-primary/20 transition-all duration-500 h-full"
      aria-label={`Explore ${dest.name}`}
    >
      {/* Photo cover - Upgraded to cinematic 4:3 aspect ratio */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-3">
        {imgError ? (
          <div className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${dest.gradient} text-6xl`}>
            {dest.emoji}
          </div>
        ) : (
          <img
            src={dest.image.replace('600x360', '800x800')}
            alt={dest.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            onError={() => setImgError(true)}
          />
        )}
        
        {/* Cinematic dark overlay for depth and contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 opacity-50 group-hover:opacity-70 transition-opacity duration-500 pointer-events-none" />

        {/* Rating badge */}
        <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/40 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
          <Star className="h-3 w-3 fill-white text-white" />
          {dest.rating}
        </div>
        
        {/* Continent tag */}
        <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-md text-white text-[10px] font-medium px-2.5 py-1 rounded-full tracking-wide uppercase">
          {dest.continent}
        </div>
      </div>

      {/* Content - Kept original layout but improved typography */}
      <div className="px-2 pb-2 flex flex-col flex-1">
        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-2">
          {dest.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-primary/5 text-primary">
              {tag}
            </span>
          ))}
        </div>

        {/* Name + country */}
        <h3 className="font-bold text-foreground text-base leading-tight mb-0.5 group-hover:text-primary transition-colors">
          {dest.name}
        </h3>
        <p className="text-xs text-muted-foreground flex items-center gap-1 mb-2">
          <MapPin className="h-3 w-3 shrink-0" /> {dest.country}
        </p>
        <p className="text-xs text-muted-foreground leading-relaxed mb-3 flex-1 line-clamp-2">{dest.desc}</p>

        {/* Budget + explore */}
        <div className="flex items-center justify-between pt-3 border-t border-border/50">
          <div>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium mb-0.5">Est. budget</p>
            <p className="text-sm font-semibold text-foreground">{dest.budget.label}</p>
          </div>
          <span className="flex items-center gap-1 text-xs font-semibold text-primary group-hover:gap-2 transition-all">
            Explore <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </Link>
  </motion.div>
  );
};

const ExplorePage = () => {
  const [query, setQuery] = useState("");
  const [continent, setContinent] = useState("All");
  const [budgetRange, setBudgetRange] = useState(0); // index into BUDGET_RANGES
  const [activeTag, setActiveTag] = useState("");
  const [sort, setSort] = useState("rating");
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let list = DESTINATION_CARDS;

    // Search
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.country.toLowerCase().includes(q) ||
          d.region.toLowerCase().includes(q) ||
          d.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Continent
    if (continent !== "All") list = list.filter((d) => d.continent === continent);

    // Budget
    const range = BUDGET_RANGES[budgetRange];
    if (budgetRange > 0) list = list.filter((d) => d.budget.minVal <= range.max && d.budget.maxVal >= range.min);

    // Tag
    if (activeTag) list = list.filter((d) => d.tags.includes(activeTag));

    // Sort
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    else if (sort === "budget-asc") list = [...list].sort((a, b) => a.budget.minVal - b.budget.minVal);
    else if (sort === "budget-desc") list = [...list].sort((a, b) => b.budget.minVal - a.budget.minVal);
    else if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [query, continent, budgetRange, activeTag, sort]);

  const paginated = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = paginated.length < filtered.length;

  const clearFilters = () => {
    setQuery(""); setContinent("All"); setBudgetRange(0); setActiveTag(""); setSort("rating");
  };
  const isFiltered = query || continent !== "All" || budgetRange > 0 || activeTag;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20">
        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <section className="py-14 section-padding gradient-bg-subtle border-b border-border">
          <div className="container mx-auto max-w-3xl text-center">
            <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full gradient-bg-subtle text-primary text-sm font-medium mb-5">
              <Globe2 className="h-4 w-4" /> {DESTINATION_CARDS.length} destinations worldwide
            </motion.div>
            <motion.h1 {...fadeUp(0.05)} className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground mb-4">
              Explore the world, <span className="gradient-text">your way</span>
            </motion.h1>
            <motion.p {...fadeUp(0.1)} className="text-muted-foreground text-lg mb-7">
              Discover destinations across Asia, Europe, Americas, and beyond — filtered by budget, category, and vibe.
            </motion.p>

            {/* Main search */}
            <motion.div {...fadeUp(0.15)} className="relative max-w-lg mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                id="explore-search"
                type="text"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setPage(1); }}
                placeholder="Search destinations, countries, tags…"
                className="w-full h-12 pl-11 pr-10 rounded-2xl border border-input bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring shadow-sm"
              />
              {query && (
                <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  <X className="h-4 w-4" />
                </button>
              )}
            </motion.div>
          </div>
        </section>

        {/* ── Filter bar ────────────────────────────────────────────────── */}
        <div className="sticky top-16 z-10 bg-background/80 backdrop-blur-md border-b border-border section-padding py-3">
          <div className="container mx-auto">
            <div className="flex flex-wrap items-center gap-2">
              {/* Continent */}
              <div className="relative">
                <select
                  id="continent-filter"
                  value={continent}
                  onChange={(e) => { setContinent(e.target.value); setPage(1); }}
                  className="h-8 pl-3 pr-7 rounded-lg border border-input bg-card text-xs font-medium focus:outline-none focus:ring-1 focus:ring-ring appearance-none cursor-pointer"
                >
                  {CONTINENTS.map((c) => <option key={c}>{c}</option>)}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground pointer-events-none" />
              </div>

              {/* Budget */}
              <div className="relative">
                <select
                  id="budget-filter"
                  value={budgetRange}
                  onChange={(e) => { setBudgetRange(Number(e.target.value)); setPage(1); }}
                  className="h-8 pl-3 pr-7 rounded-lg border border-input bg-card text-xs font-medium focus:outline-none focus:ring-1 focus:ring-ring appearance-none cursor-pointer"
                >
                  {BUDGET_RANGES.map((r, i) => <option key={r.label} value={i}>{r.label}</option>)}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground pointer-events-none" />
              </div>

              {/* Sort */}
              <div className="relative">
                <select
                  id="sort-filter"
                  value={sort}
                  onChange={(e) => { setSort(e.target.value); setPage(1); }}
                  className="h-8 pl-3 pr-7 rounded-lg border border-input bg-card text-xs font-medium focus:outline-none focus:ring-1 focus:ring-ring appearance-none cursor-pointer"
                >
                  {SORT_OPTIONS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground pointer-events-none" />
              </div>

              {/* Tag pills */}
              <div className="flex gap-1.5 flex-wrap flex-1">
                {ALL_TAGS.slice(0, 10).map((tag) => (
                  <button
                    key={tag}
                    onClick={() => { setActiveTag(activeTag === tag ? "" : tag); setPage(1); }}
                    className={`h-7 px-3 rounded-full text-xs font-medium transition-all active:scale-95 ${activeTag === tag ? "gradient-bg text-primary-foreground" : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary"}`}
                  >
                    {tag}
                  </button>
                ))}
              </div>

              {/* Clear */}
              {isFiltered && (
                <button onClick={clearFilters} className="flex items-center gap-1.5 h-7 px-3 rounded-full bg-destructive/10 text-destructive text-xs font-medium hover:bg-destructive/20 transition-colors">
                  <X className="h-3 w-3" /> Clear
                </button>
              )}

              {/* Result count */}
              <p className="text-xs text-muted-foreground ml-auto shrink-0">
                {filtered.length} destination{filtered.length !== 1 ? "s" : ""}
              </p>
            </div>
          </div>
        </div>

        {/* ── Grid ──────────────────────────────────────────────────────── */}
        <div className="section-padding py-10">
          <div className="container mx-auto">
            <AnimatePresence mode="wait">
              {filtered.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-20"
                >
                  <p className="text-5xl mb-4">🗺️</p>
                  <h3 className="font-bold text-foreground mb-2">No destinations found</h3>
                  <p className="text-muted-foreground text-sm mb-4">Try adjusting your search or filters.</p>
                  <button onClick={clearFilters} className="text-sm text-primary hover:underline">Clear all filters</button>
                </motion.div>
              ) : (
                <motion.div key="grid" layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {paginated.map((dest, i) => (
                    <DestCard key={dest.slug} dest={dest} idx={i} />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Load more */}
            {hasMore && (
              <div className="flex justify-center mt-10">
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={() => setPage((p) => p + 1)}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl gradient-bg text-primary-foreground font-semibold text-sm hover:opacity-90 active:scale-[0.97] transition-all"
                >
                  <TrendingUp className="h-4 w-4" />
                  Load more ({filtered.length - paginated.length} remaining)
                </motion.button>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ExplorePage;

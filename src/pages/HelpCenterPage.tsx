import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, Search, ChevronDown, ChevronUp, MessageCircle, BookOpen, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState } from "react";
import { Link } from "react-router-dom";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20, filter: "blur(4px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const FAQS = [
  { q: "How does the AI itinerary generator work?", a: "Our AI uses Google Gemini to analyse your destination, trip length, budget, travel style, and interests — then generates a detailed day-by-day itinerary with morning, afternoon, and evening plans, along with a budget breakdown." },
  { q: "Do I need an account to use TripSync AI?", a: "You can generate itineraries without an account. However, to save trips, create a travel profile, and connect with travel buddies, you'll need to sign up (it's free)." },
  { q: "Is my data private and secure?", a: "Yes. All data is stored securely in Supabase with Row Level Security (RLS) — meaning you can only ever access your own data. We never sell personal data to third parties." },
  { q: "How does Find Buddy work?", a: "When you create a travel profile with your destination, dates, and interests, other logged-in users heading to the same place can discover you. You can then connect and plan together." },
  { q: "Can I save and edit my itineraries?", a: "Yes. After generating an itinerary, click 'Save Trip' to store it in your account. Head to Saved Trips to view or delete any saved plans." },
  { q: "What happens if AI generation fails?", a: "If your Gemini API key is missing or hits a rate limit, TripSync falls back to a built-in smart itinerary generator that still produces a high-quality plan." },
  { q: "How accurate is the budget estimate?", a: "Budget estimates are indicative and based on typical costs for the selected travel style. Prices vary by season, booking timing, and personal preferences." },
  { q: "Can I use TripSync AI offline?", a: "No — itinerary generation and buddy matching require an internet connection to communicate with our servers and the Gemini AI API." },
];

const TOPICS = [
  { icon: <Zap className="h-5 w-5" />, title: "Getting Started", desc: "Account setup, first itinerary, and app navigation." },
  { icon: <BookOpen className="h-5 w-5" />, title: "AI Planner", desc: "How to generate, customise, and save AI itineraries." },
  { icon: <MessageCircle className="h-5 w-5" />, title: "Find Buddy", desc: "Creating your travel profile and connecting with others." },
  { icon: <HelpCircle className="h-5 w-5" />, title: "Account & Billing", desc: "Profile settings, data export, and account deletion." },
];

const FaqItem = ({ q, a, index }: { q: string; a: string; index: number }) => {
  const [open, setOpen] = useState(false);
  return (
    <motion.div {...fadeUp(index * 0.05)} className="border-b border-border last:border-0">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between gap-4 py-5 text-left group">
        <span className="font-medium text-foreground text-sm group-hover:text-primary transition-colors">{q}</span>
        {open ? <ChevronUp className="h-4 w-4 text-primary shrink-0" /> : <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
            <p className="text-sm text-muted-foreground leading-relaxed pb-5">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const HelpCenterPage = () => {
  const [query, setQuery] = useState("");
  const filtered = FAQS.filter((f) => !query || f.q.toLowerCase().includes(query.toLowerCase()) || f.a.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20">
        {/* Hero */}
        <section className="py-16 section-padding text-center bg-card border-b border-border">
          <div className="container mx-auto max-w-2xl">
            <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full gradient-bg-subtle text-primary text-sm font-medium mb-5">
              <HelpCircle className="h-4 w-4" /> Help Center
            </motion.div>
            <motion.h1 {...fadeUp(0.05)} className="text-4xl font-extrabold tracking-tight text-foreground mb-4">
              How can we <span className="gradient-text">help you?</span>
            </motion.h1>
            <motion.div {...fadeUp(0.1)} className="relative max-w-md mx-auto">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search FAQs…"
                className="w-full h-12 pl-10 pr-4 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            </motion.div>
          </div>
        </section>

        {/* Topics */}
        <section className="py-14 section-padding">
          <div className="container mx-auto max-w-4xl">
            <motion.h2 {...fadeUp(0)} className="text-xl font-bold text-foreground mb-6 text-center">Browse by topic</motion.h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
              {TOPICS.map((t, i) => (
                <motion.div key={t.title} {...fadeUp(i * 0.07)} className="bg-card border border-border rounded-2xl p-5 hover:shadow-md hover:shadow-primary/[0.05] transition-all cursor-pointer hover:border-primary/30">
                  <div className="h-9 w-9 rounded-xl gradient-bg flex items-center justify-center text-primary-foreground mb-3">{t.icon}</div>
                  <h3 className="font-semibold text-foreground text-sm mb-1">{t.title}</h3>
                  <p className="text-xs text-muted-foreground">{t.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* FAQs */}
            <motion.h2 {...fadeUp(0)} className="text-xl font-bold text-foreground mb-2">Frequently asked questions</motion.h2>
            {filtered.length === 0 ? (
              <p className="text-muted-foreground text-sm py-8">No results for "{query}".</p>
            ) : (
              <div className="bg-card border border-border rounded-2xl px-6 divide-y divide-border">
                {filtered.map((f, i) => <FaqItem key={f.q} q={f.q} a={f.a} index={i} />)}
              </div>
            )}
          </div>
        </section>

        {/* Still stuck */}
        <section className="py-14 section-padding bg-card border-t border-border text-center">
          <div className="container mx-auto max-w-md">
            <motion.h2 {...fadeUp(0)} className="text-xl font-bold text-foreground mb-3">Still need help?</motion.h2>
            <motion.p {...fadeUp(0.05)} className="text-muted-foreground text-sm mb-6">Our support team is here Mon–Sat, 9am–6pm IST.</motion.p>
            <motion.div {...fadeUp(0.1)}>
              <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl gradient-bg text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity">
                <MessageCircle className="h-4 w-4" /> Contact support
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default HelpCenterPage;

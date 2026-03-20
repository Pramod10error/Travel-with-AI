import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Brain, MapPin, Calendar, DollarSign, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const PlannerPage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="pt-24 pb-16 section-padding">
      <div className="container mx-auto max-w-3xl">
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

        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="bg-card rounded-3xl border border-border p-6 md:p-8 shadow-lg shadow-primary/[0.04]"
        >
          <div className="space-y-5">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Destination</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input type="text" placeholder="e.g., Bali, Paris, Manali..." className="w-full h-11 pl-10 pr-4 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Days</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input type="number" min={1} max={30} placeholder="5" className="w-full h-11 pl-10 pr-4 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Budget</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input type="text" placeholder="e.g., ₹15,000" className="w-full h-11 pl-10 pr-4 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                </div>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Interests</label>
              <div className="flex flex-wrap gap-2">
                {["Culture", "Beach", "Adventure", "Food", "Nature", "Nightlife", "Shopping", "History"].map((tag) => (
                  <button key={tag} className="px-3 py-1.5 rounded-lg border border-input text-sm text-muted-foreground hover:border-primary hover:text-primary hover:bg-primary/5 transition-colors active:scale-95">
                    {tag}
                  </button>
                ))}
              </div>
            </div>
            <Button className="w-full gradient-bg text-primary-foreground border-0 hover:opacity-90 active:scale-[0.97] transition-all rounded-xl h-12 text-base font-semibold">
              <Brain className="mr-2 h-4 w-4" /> Generate Itinerary <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </motion.div>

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

export default PlannerPage;

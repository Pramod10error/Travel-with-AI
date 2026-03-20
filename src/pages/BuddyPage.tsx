import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Users, Search, MapPin, Calendar, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const mockBuddies = [
  { name: "Arjun Mehta", age: 26, dest: "Bali", dates: "Apr 10–15", interests: ["Beach", "Food"], match: 92 },
  { name: "Sara Kim", age: 24, dest: "Bali", dates: "Apr 12–18", interests: ["Culture", "Beach"], match: 87 },
  { name: "Liam O'Brien", age: 29, dest: "Manali", dates: "Mar 20–25", interests: ["Adventure", "Nature"], match: 78 },
];

const BuddyPage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="pt-24 pb-16 section-padding">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full gradient-bg-subtle text-primary text-sm font-medium mb-4">
            <Heart className="h-4 w-4" /> Smart Matching
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3">
            Find your <span className="gradient-text">travel buddy</span>
          </h1>
          <p className="text-muted-foreground">Connect with like-minded travelers heading your way.</p>
        </motion.div>

        {/* Search bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-3 mb-10"
        >
          <div className="relative flex-1">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input type="text" placeholder="Where are you heading?" className="w-full h-11 pl-10 pr-4 rounded-xl border border-input bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div className="relative w-full sm:w-44">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input type="text" placeholder="Travel dates" className="w-full h-11 pl-10 pr-4 rounded-xl border border-input bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <Button className="gradient-bg text-primary-foreground border-0 rounded-xl h-11 px-6 active:scale-95">
            <Search className="mr-2 h-4 w-4" /> Search
          </Button>
        </motion.div>

        {/* Results */}
        <div className="space-y-4">
          {mockBuddies.map((b, i) => (
            <motion.div
              key={b.name}
              initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
              className="bg-card rounded-2xl border border-border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-lg hover:shadow-primary/[0.04] transition-shadow"
            >
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full gradient-bg flex items-center justify-center text-primary-foreground font-bold text-lg shrink-0">
                  {b.name[0]}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{b.name}, {b.age}</p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                    <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {b.dest}</span>
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {b.dates}</span>
                  </div>
                  <div className="flex gap-1.5 mt-2">
                    {b.interests.map((t) => (
                      <span key={t} className="text-[11px] px-2 py-0.5 rounded-md gradient-bg-subtle text-primary font-medium">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 sm:flex-col sm:items-end">
                <span className="text-sm font-bold text-primary">{b.match}% match</span>
                <Button size="sm" className="gradient-bg text-primary-foreground border-0 rounded-xl active:scale-95">
                  <Users className="mr-1.5 h-3.5 w-3.5" /> Connect
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
    <Footer />
  </div>
);

export default BuddyPage;

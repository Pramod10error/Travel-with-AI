import { motion } from "framer-motion";
import { ArrowRight, Users, Sparkles, MapPin, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";

const FloatingCard = ({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 1 + delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    className={`glass rounded-2xl shadow-xl shadow-foreground/[0.06] border border-border/50 ${className}`}
  >
    {children}
  </motion.div>
);

const HeroSection = () => (
  <section className="relative min-h-[100svh] flex items-center overflow-hidden">
    {/* Background */}
    <div className="absolute inset-0">
      <img src={heroBg} alt="" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-foreground/20" />
    </div>

    <div className="container mx-auto section-padding relative z-10 pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-sm font-medium mb-6"
          >
            <Sparkles className="h-4 w-4" />
            Powered by Gemini AI
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[0.95] text-white mb-6"
          >
            Plan Smart.{" "}
            <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
              Travel Together.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg text-white/75 max-w-lg mb-8 leading-relaxed"
          >
            AI-powered trip planning meets real travel companions. Create personalized itineraries and find like-minded travelers — all in one place.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-3"
          >
            <Button asChild size="lg" className="gradient-bg text-primary-foreground border-0 hover:opacity-90 active:scale-[0.97] transition-all rounded-xl h-12 px-7 text-base font-semibold shadow-lg">
              <Link to="/planner">
                Start Planning <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-white/10 border-white/25 text-white hover:bg-white/20 active:scale-[0.97] transition-all rounded-xl h-12 px-7 text-base font-semibold backdrop-blur-sm">
              <Link to="/buddy">
                <Users className="mr-2 h-4 w-4" /> Find Travel Buddy
              </Link>
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="flex gap-8 mt-10"
          >
            {[
              { val: "12K+", label: "Trips planned" },
              { val: "8.4K", label: "Travelers matched" },
              { val: "4.9", label: "Avg. rating" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-xl font-bold text-white">{s.val}</div>
                <div className="text-xs text-white/55">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right floating cards */}
        <div className="hidden lg:block relative h-[420px]">
          <FloatingCard className="absolute top-0 right-0 p-4 w-56 animate-float" delay={0}>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-9 w-9 rounded-full gradient-bg flex items-center justify-center">
                <MapPin className="h-4 w-4 text-primary-foreground" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Bali, Indonesia</p>
                <p className="text-xs text-muted-foreground">5 days itinerary</p>
              </div>
            </div>
            <div className="flex gap-1.5 mt-2">
              {["Culture", "Beach", "Food"].map((t) => (
                <span key={t} className="text-[11px] px-2 py-0.5 rounded-md gradient-bg-subtle text-primary font-medium">{t}</span>
              ))}
            </div>
          </FloatingCard>

          <FloatingCard className="absolute top-36 left-0 p-4 w-52 animate-float-delayed" delay={0.15}>
            <div className="flex items-center gap-2 mb-2">
              <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center text-sm">👩‍💻</div>
              <div className="h-8 w-8 rounded-full bg-teal-100 flex items-center justify-center text-sm -ml-2 border-2 border-card">🧑‍🎨</div>
              <div className="h-8 w-8 rounded-full bg-rose-100 flex items-center justify-center text-sm -ml-2 border-2 border-card">🏄</div>
            </div>
            <p className="text-sm font-semibold text-foreground">3 buddies matched!</p>
            <p className="text-xs text-muted-foreground mt-0.5">Same destination & dates</p>
          </FloatingCard>

          <FloatingCard className="absolute bottom-4 right-8 p-4 w-60 animate-float" delay={0.3}>
            <div className="flex items-center gap-1 mb-1.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-sm text-foreground italic">"Best trip planning app I've ever used!"</p>
            <p className="text-xs text-muted-foreground mt-1.5">— Priya S., Delhi</p>
          </FloatingCard>
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;

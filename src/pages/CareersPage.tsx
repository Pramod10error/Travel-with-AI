import { motion } from "framer-motion";
import { MapPin, Sparkles, Heart, Zap, Globe2, ArrowRight, Briefcase, Users, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20, filter: "blur(4px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const ROLES = [
  { title: "Senior Full-Stack Engineer", dept: "Engineering", location: "Remote · India / Global", type: "Full-time" },
  { title: "AI/ML Engineer — Travel NLP", dept: "AI Research", location: "Remote · India / Global", type: "Full-time" },
  { title: "Product Designer (UX)", dept: "Design", location: "Remote", type: "Full-time" },
  { title: "Growth Marketing Manager", dept: "Marketing", location: "Bangalore, India", type: "Full-time" },
  { title: "Travel Content Strategist", dept: "Content", location: "Remote", type: "Contract" },
  { title: "Community Manager", dept: "Community", location: "Remote", type: "Part-time" },
];

const VALUES = [
  { icon: <Globe2 className="h-5 w-5" />, title: "Travel-first culture", desc: "We fund one team offsite per quarter — to a new destination, of course." },
  { icon: <Sparkles className="h-5 w-5" />, title: "AI-native mindset", desc: "Every feature we ship is powered by or informed by AI — we live and breathe it." },
  { icon: <Heart className="h-5 w-5" />, title: "People over process", desc: "Async-first, no micromanagement. We trust smart people to do great work." },
  { icon: <Zap className="h-5 w-5" />, title: "Ship fast, iterate faster", desc: "We move quickly, learn in the open, and celebrate smart failures." },
];

const PERKS = [
  "Fully remote-friendly", "₹2L annual travel stipend", "Health insurance",
  "Learning & development budget", "Flexible hours", "Stock options", "Home office setup allowance", "Team retreats",
];

const CareersPage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="pt-20">
      {/* Hero */}
      <section className="py-20 section-padding text-center">
        <div className="container mx-auto max-w-3xl">
          <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full gradient-bg-subtle text-primary text-sm font-medium mb-6">
            <Briefcase className="h-4 w-4" /> We're hiring
          </motion.div>
          <motion.h1 {...fadeUp(0.05)} className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground mb-5">
            Build the future of <span className="gradient-text">AI travel</span>
          </motion.h1>
          <motion.p {...fadeUp(0.1)} className="text-lg text-muted-foreground leading-relaxed mb-8">
            Join a small, passionate team making travel planning smarter, more personal, and more fun. We're remote-first and backed by a love for exploration.
          </motion.p>
          <motion.div {...fadeUp(0.15)} className="flex flex-wrap gap-4 justify-center text-sm text-muted-foreground">
            {[["Users", "12K+", <Users className="h-4 w-4" />], ["Team", "18 people", <Heart className="h-4 w-4" />], ["Growth", "40% MoM", <TrendingUp className="h-4 w-4" />]].map(([label, val, icon]) => (
              <div key={label as string} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-card border border-border">
                <span className="text-primary">{icon as React.ReactNode}</span>
                <span className="font-semibold text-foreground">{val as string}</span>
                <span>{label as string}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 section-padding bg-card border-y border-border">
        <div className="container mx-auto max-w-5xl">
          <motion.h2 {...fadeUp(0)} className="text-2xl font-bold text-foreground mb-8 text-center">Our values</motion.h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((v, i) => (
              <motion.div key={v.title} {...fadeUp(i * 0.06)} className="bg-background rounded-2xl border border-border p-5">
                <div className="h-9 w-9 rounded-xl gradient-bg flex items-center justify-center text-primary-foreground mb-3">{v.icon}</div>
                <h3 className="font-semibold text-foreground mb-1.5 text-sm">{v.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="py-16 section-padding">
        <div className="container mx-auto max-w-4xl">
          <motion.h2 {...fadeUp(0)} className="text-2xl font-bold text-foreground mb-6 text-center">Perks & benefits</motion.h2>
          <div className="flex flex-wrap gap-3 justify-center">
            {PERKS.map((p, i) => (
              <motion.span key={p} {...fadeUp(i * 0.04)} className="px-4 py-2 rounded-xl border border-border bg-card text-sm text-foreground font-medium">
                ✓ {p}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Open roles */}
      <section className="py-16 section-padding bg-card border-y border-border">
        <div className="container mx-auto max-w-4xl">
          <motion.h2 {...fadeUp(0)} className="text-2xl font-bold text-foreground mb-8">Open roles</motion.h2>
          <div className="space-y-3">
            {ROLES.map((r, i) => (
              <motion.div key={r.title} {...fadeUp(i * 0.06)}
                className="bg-background rounded-2xl border border-border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md hover:shadow-primary/[0.05] transition-all">
                <div>
                  <p className="font-semibold text-foreground mb-1">{r.title}</p>
                  <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Briefcase className="h-3 w-3" />{r.dept}</span>
                    <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{r.location}</span>
                    <span className="px-2 py-0.5 rounded-md bg-muted font-medium">{r.type}</span>
                  </div>
                </div>
                <Button asChild size="sm" className="gradient-bg text-primary-foreground border-0 rounded-xl shrink-0 active:scale-95">
                  <Link to="/contact">Apply <ArrowRight className="ml-1.5 h-3.5 w-3.5" /></Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 section-padding text-center">
        <div className="container mx-auto max-w-xl">
          <motion.h2 {...fadeUp(0)} className="text-2xl font-bold text-foreground mb-3">Don't see your role?</motion.h2>
          <motion.p {...fadeUp(0.05)} className="text-muted-foreground mb-6">Send us a speculative application — we love meeting talented people.</motion.p>
          <motion.div {...fadeUp(0.1)}>
            <Button asChild className="gradient-bg text-primary-foreground border-0 rounded-xl h-11 px-7 font-semibold">
              <Link to="/contact">Get in touch <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
    <Footer />
  </div>
);

export default CareersPage;

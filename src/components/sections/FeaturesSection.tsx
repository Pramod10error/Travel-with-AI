import { motion } from "framer-motion";
import {
  Brain, Calendar, DollarSign, Lightbulb,
  Search, MessageCircle, ShieldCheck, Heart, ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const aiFeatures = [
  { icon: Brain, label: "AI itinerary generation" },
  { icon: DollarSign, label: "Budget breakdown & tips" },
  { icon: Calendar, label: "Day-wise planning" },
  { icon: Lightbulb, label: "Smart suggestions" },
];

const buddyFeatures = [
  { icon: Search, label: "Match by interest & dates" },
  { icon: MessageCircle, label: "In-app chat system" },
  { icon: ShieldCheck, label: "Verified connections" },
  { icon: Heart, label: "Reviews & ratings" },
];

const FeaturesSection = () => (
  <section className="py-24 lg:py-32 section-padding gradient-bg-subtle">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
          Two powerful tools, <span className="gradient-text">one platform</span>
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto">
          Plan your perfect trip with AI, then find the perfect companion to share it with.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">

        {/* ── AI Planner card ─────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: -20, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link
            to="/planner"
            aria-label="Go to AI Planner"
            className="group block bg-card rounded-3xl p-8 border border-border
              hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/[0.08]
              active:scale-[0.985] transition-all duration-300 cursor-pointer h-full"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full gradient-bg text-primary-foreground text-xs font-semibold mb-6">
              <Brain className="h-3.5 w-3.5" /> AI Planner
            </div>

            {/* Title row */}
            <div className="flex items-start justify-between gap-3 mb-2">
              <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-200">
                Intelligent Trip Planning
              </h3>
              <span className="shrink-0 h-8 w-8 rounded-xl gradient-bg-subtle flex items-center justify-center text-primary translate-x-0 group-hover:translate-x-1 transition-transform duration-300">
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>

            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Tell us where, when, and your budget. Our AI creates a complete, personalized itinerary in seconds.
            </p>

            {/* Feature list */}
            <div className="space-y-3">
              {aiFeatures.map((f, i) => (
                <motion.div
                  key={f.label}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}
                  className="flex items-center gap-3 text-sm"
                >
                  <div className="h-8 w-8 rounded-lg gradient-bg-subtle flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <f.icon className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">{f.label}</span>
                </motion.div>
              ))}
            </div>

            {/* Bottom CTA hint */}
            <div className="mt-6 pt-5 border-t border-border flex items-center gap-2 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span>Start planning your trip</span>
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform duration-300" />
            </div>
          </Link>
        </motion.div>

        {/* ── Buddy Finder card ───────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: 20, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link
            to="/buddy"
            aria-label="Go to Find Buddy"
            className="group block bg-card rounded-3xl p-8 border border-border
              hover:border-accent/40 hover:shadow-2xl hover:shadow-accent/[0.08]
              active:scale-[0.985] transition-all duration-300 cursor-pointer h-full"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-semibold mb-6">
              <Heart className="h-3.5 w-3.5" /> Buddy Finder
            </div>

            {/* Title row */}
            <div className="flex items-start justify-between gap-3 mb-2">
              <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors duration-200">
                Find Your Travel Match
              </h3>
              <span className="shrink-0 h-8 w-8 rounded-xl bg-accent/20 flex items-center justify-center text-accent translate-x-0 group-hover:translate-x-1 transition-transform duration-300">
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>

            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Connect with travelers heading to the same place. Matched by destination, dates, interests, and budget.
            </p>

            {/* Feature list */}
            <div className="space-y-3">
              {buddyFeatures.map((f, i) => (
                <motion.div
                  key={f.label}
                  initial={{ opacity: 0, x: 8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}
                  className="flex items-center gap-3 text-sm"
                >
                  <div className="h-8 w-8 rounded-lg bg-accent/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <f.icon className="h-4 w-4 text-accent" />
                  </div>
                  <span className="text-foreground font-medium">{f.label}</span>
                </motion.div>
              ))}
            </div>

            {/* Bottom CTA hint */}
            <div className="mt-6 pt-5 border-t border-border flex items-center gap-2 text-xs font-medium text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span>Find your travel buddy</span>
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform duration-300" />
            </div>
          </Link>
        </motion.div>

      </div>
    </div>
  </section>
);

export default FeaturesSection;

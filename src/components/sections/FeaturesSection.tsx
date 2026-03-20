import { motion } from "framer-motion";
import { Brain, Calendar, DollarSign, Lightbulb, Search, MessageCircle, ShieldCheck, Heart } from "lucide-react";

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
        {/* AI Planner */}
        <motion.div
          initial={{ opacity: 0, x: -20, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="bg-card rounded-3xl p-8 border border-border"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full gradient-bg text-primary-foreground text-xs font-semibold mb-6">
            <Brain className="h-3.5 w-3.5" /> AI Planner
          </div>
          <h3 className="text-xl font-bold text-foreground mb-2">Intelligent Trip Planning</h3>
          <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
            Tell us where, when, and your budget. Our AI creates a complete, personalized itinerary in seconds.
          </p>
          <div className="space-y-3">
            {aiFeatures.map((f) => (
              <div key={f.label} className="flex items-center gap-3 text-sm">
                <div className="h-8 w-8 rounded-lg gradient-bg-subtle flex items-center justify-center shrink-0">
                  <f.icon className="h-4 w-4 text-primary" />
                </div>
                <span className="text-foreground font-medium">{f.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Buddy Finder */}
        <motion.div
          initial={{ opacity: 0, x: 20, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="bg-card rounded-3xl p-8 border border-border"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-semibold mb-6">
            <Heart className="h-3.5 w-3.5" /> Buddy Finder
          </div>
          <h3 className="text-xl font-bold text-foreground mb-2">Find Your Travel Match</h3>
          <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
            Connect with travelers heading to the same place. Matched by destination, dates, interests, and budget.
          </p>
          <div className="space-y-3">
            {buddyFeatures.map((f) => (
              <div key={f.label} className="flex items-center gap-3 text-sm">
                <div className="h-8 w-8 rounded-lg bg-accent/30 flex items-center justify-center shrink-0">
                  <f.icon className="h-4 w-4 text-accent" />
                </div>
                <span className="text-foreground font-medium">{f.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default FeaturesSection;

import { motion } from "framer-motion";
import { Bot, Users, ShieldCheck, Zap } from "lucide-react";

const cards = [
  { icon: Bot, title: "AI-Based Planning", desc: "Smart itineraries powered by Gemini AI — personalized to your style, budget, and interests." },
  { icon: Users, title: "Smart Travel Matching", desc: "Find verified travel companions with similar destinations, dates, and vibes." },
  { icon: ShieldCheck, title: "Safe & Verified Users", desc: "Email verification, reviews, and report system keep our community trustworthy." },
  { icon: Zap, title: "Fast & Personalized", desc: "Get a complete trip plan in seconds — with budget breakdowns and local tips." },
];

const WhyChooseUsSection = () => (
  <section className="py-24 lg:py-32 section-padding">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
          Why travelers choose <span className="gradient-text">TripSync AI</span>
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto">
          Everything you need to plan unforgettable trips — intelligently and socially.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="group relative bg-card rounded-2xl p-6 border border-border hover:shadow-xl hover:shadow-primary/[0.06] transition-shadow duration-300"
          >
            <div className="h-12 w-12 rounded-xl gradient-bg-subtle flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-200">
              <card.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-base font-semibold text-foreground mb-2">{card.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{card.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUsSection;

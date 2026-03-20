import { motion } from "framer-motion";
import { Globe, Compass, Heart } from "lucide-react";

const AboutSection = () => (
  <section className="py-24 lg:py-32 section-padding">
    <div className="container mx-auto">
      <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-5">
            Travel should be{" "}
            <span className="gradient-text">personal, smart & shared</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            We built TripSync AI because we were tired of generic itineraries and solo travel anxiety. Our mission is to make every trip smarter through AI and every journey richer through human connection.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Whether you're a solo explorer seeking companions or a planner who wants AI precision — we've got you covered.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-2 gap-4"
        >
          {[
            { icon: Globe, title: "Global Reach", desc: "Plan trips to 190+ countries with local insights." },
            { icon: Compass, title: "Smart Discovery", desc: "AI finds hidden gems beyond tourist traps." },
            { icon: Heart, title: "Real Connections", desc: "Verified travelers, honest reviews." },
            { icon: Globe, title: "Always Free", desc: "Core planning and matching — completely free." },
          ].map((item, i) => (
            <div key={item.title} className="bg-card rounded-2xl p-5 border border-border">
              <item.icon className="h-6 w-6 text-primary mb-3" />
              <h3 className="text-sm font-semibold text-foreground mb-1">{item.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;

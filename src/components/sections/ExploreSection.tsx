import { motion } from "framer-motion";
import { MapPin, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import goaImg from "@/assets/dest-goa.jpg";
import baliImg from "@/assets/dest-bali.jpg";
import manaliImg from "@/assets/dest-manali.jpg";
import parisImg from "@/assets/dest-paris.jpg";

const destinations = [
  { name: "Goa", country: "India", rating: 4.7, desc: "Sun-kissed beaches, vibrant nightlife, and Portuguese heritage.", img: goaImg, budget: "₹8K–15K" },
  { name: "Bali", country: "Indonesia", rating: 4.9, desc: "Terraced rice fields, ancient temples, and surf-ready coastlines.", img: baliImg, budget: "$500–900" },
  { name: "Manali", country: "India", rating: 4.6, desc: "Snow-capped peaks, pine forests, and adventure sports paradise.", img: manaliImg, budget: "₹6K–12K" },
  { name: "Paris", country: "France", rating: 4.8, desc: "Timeless art, romantic boulevards, and world-class cuisine.", img: parisImg, budget: "€800–1.5K" },
];

const ExploreSection = () => (
  <section className="py-24 lg:py-32 section-padding">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
      >
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3">
            Trending <span className="gradient-text">destinations</span>
          </h2>
          <p className="text-muted-foreground max-w-md">
            Popular spots our travelers are exploring right now.
          </p>
        </div>
        <Button asChild variant="outline" className="self-start sm:self-auto rounded-xl active:scale-95 transition-transform">
          <Link to="/explore">
            View all <ArrowRight className="ml-1.5 h-4 w-4" />
          </Link>
        </Button>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {destinations.map((d, i) => (
          <motion.div
            key={d.name}
            initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl hover:shadow-primary/[0.06] transition-all duration-300"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={d.img}
                alt={d.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-lg bg-foreground/60 backdrop-blur-md text-white text-xs font-medium">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" /> {d.rating}
              </div>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-1.5 text-muted-foreground text-xs mb-1.5">
                <MapPin className="h-3 w-3" /> {d.country}
              </div>
              <h3 className="text-base font-semibold text-foreground mb-1">{d.name}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed mb-3">{d.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-primary">{d.budget}</span>
                <Button asChild variant="ghost" size="sm" className="h-8 text-xs text-primary hover:text-primary active:scale-95">
                  <Link to="/explore">Explore</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ExploreSection;

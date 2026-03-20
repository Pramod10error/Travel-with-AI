import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  { name: "Ananya Sharma", from: "Mumbai", text: "TripSync planned my entire Bali trip in 30 seconds — with budget breakdown and hidden gems I wouldn't have found myself. Absolutely magical.", rating: 5 },
  { name: "Marcus Tran", from: "Melbourne", text: "Found two amazing travel buddies for my Rajasthan road trip. We're still friends a year later. This app changed how I travel.", rating: 5 },
  { name: "Leila Moreau", from: "Lyon", text: "The AI suggested an itinerary that felt like it was made by a local guide. Way better than generic travel blogs.", rating: 5 },
  { name: "Rohan Desai", from: "Bangalore", text: "Budget-friendly plans that actually work. Saved me hours of research and ₹12,000 on my Manali trip.", rating: 4 },
];

const TestimonialsSection = () => {
  const [idx, setIdx] = useState(0);
  const prev = () => setIdx((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIdx((i) => (i + 1) % testimonials.length);
  const t = testimonials[idx];

  return (
    <section className="py-24 lg:py-32 section-padding gradient-bg-subtle">
      <div className="container mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-12">
            Loved by <span className="gradient-text">travelers</span>
          </h2>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="bg-card rounded-3xl p-8 md:p-10 border border-border shadow-lg shadow-primary/[0.04]"
            >
              <Quote className="h-8 w-8 text-primary/20 mx-auto mb-4" />
              <div className="flex items-center justify-center gap-1 mb-5">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < t.rating ? "fill-amber-400 text-amber-400" : "text-border"}`} />
                ))}
              </div>
              <p className="text-foreground text-lg leading-relaxed mb-6 max-w-xl mx-auto">{t.text}</p>
              <div>
                <p className="text-sm font-semibold text-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.from}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-3 mt-8">
            <button onClick={prev} className="h-10 w-10 rounded-xl bg-card border border-border flex items-center justify-center hover:bg-muted active:scale-95 transition-all">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-1.5">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setIdx(i)} className={`h-2 rounded-full transition-all duration-300 ${i === idx ? "w-6 gradient-bg" : "w-2 bg-border hover:bg-muted-foreground/30"}`} />
              ))}
            </div>
            <button onClick={next} className="h-10 w-10 rounded-xl bg-card border border-border flex items-center justify-center hover:bg-muted active:scale-95 transition-all">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

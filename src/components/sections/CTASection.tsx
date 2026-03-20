import { motion } from "framer-motion";
import { ArrowRight, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const CTASection = () => (
  <section className="py-24 lg:py-32 section-padding">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="gradient-bg rounded-3xl p-10 md:p-16 text-center relative overflow-hidden"
      >
        {/* Subtle decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className="relative z-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary-foreground tracking-tight mb-4 leading-tight">
            Start your journey today
          </h2>
          <p className="text-primary-foreground/75 max-w-md mx-auto mb-8 text-base">
            Join thousands of travelers planning smarter and exploring together.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="bg-white text-foreground hover:bg-white/90 active:scale-[0.97] transition-all rounded-xl h-12 px-7 text-base font-semibold shadow-lg">
              <Link to="/planner">
                Plan Trip <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" className="bg-white/15 text-primary-foreground border border-white/25 hover:bg-white/25 active:scale-[0.97] transition-all rounded-xl h-12 px-7 text-base font-semibold">
              <Link to="/buddy">
                <Users className="mr-2 h-4 w-4" /> Find Buddy
              </Link>
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default CTASection;

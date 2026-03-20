import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ExploreSection from "@/components/sections/ExploreSection";
import { motion } from "framer-motion";

const ExplorePage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="pt-20">
      <motion.div
        initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.6 }}
        className="container mx-auto section-padding pt-8 text-center"
      >
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3">
          Explore <span className="gradient-text">destinations</span>
        </h1>
        <p className="text-muted-foreground max-w-md mx-auto">Discover amazing places curated by our community and AI.</p>
      </motion.div>
      <ExploreSection />
    </div>
    <Footer />
  </div>
);

export default ExplorePage;

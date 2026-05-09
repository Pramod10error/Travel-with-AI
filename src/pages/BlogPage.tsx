import { motion } from "framer-motion";
import { BookOpen, Tag, ArrowRight, Clock, User } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link } from "react-router-dom";
import { BLOG_POSTS } from "@/data/blogPosts";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20, filter: "blur(4px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const CATEGORIES = ["All", "AI Travel", "Destination Guide", "Travel Tips", "Safety", "TripSync Features"];

const BlogPage = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === active);
  const [featured, ...rest] = filtered;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20">
        {/* Header */}
        <section className="py-16 section-padding text-center">
          <div className="container mx-auto max-w-2xl">
            <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full gradient-bg-subtle text-primary text-sm font-medium mb-5">
              <BookOpen className="h-4 w-4" /> TripSync Blog
            </motion.div>
            <motion.h1 {...fadeUp(0.05)} className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground mb-4">
              Travel smarter, <span className="gradient-text">explore deeper</span>
            </motion.h1>
            <motion.p {...fadeUp(0.1)} className="text-muted-foreground text-lg">
              AI insights, destination guides, budget tips, and community stories.
            </motion.p>
          </div>
        </section>

        {/* Category filter */}
        <div className="section-padding mb-10">
          <div className="container mx-auto max-w-5xl flex flex-wrap gap-2 justify-center">
            {CATEGORIES.map((c) => (
              <button key={c} onClick={() => setActive(c)}
                className={`px-4 py-1.5 rounded-xl text-sm font-medium transition-all active:scale-95 ${active === c ? "gradient-bg text-primary-foreground" : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Posts */}
        <div className="section-padding pb-20">
          <div className="container mx-auto max-w-5xl">
            {!featured ? (
              <p className="text-center text-muted-foreground py-20">No posts in this category yet.</p>
            ) : (
              <>
                {/* Featured post — fully clickable */}
                <motion.div {...fadeUp(0)} className="mb-8">
                  <Link
                    to={`/blog/${featured.slug}`}
                    className="block bg-card border border-border rounded-3xl overflow-hidden hover:shadow-xl hover:shadow-primary/[0.05] transition-all duration-300 group"
                  >
                    <div className="grid md:grid-cols-2">
                      <div className={`flex items-center justify-center bg-gradient-to-br ${featured.coverGradient} min-h-[200px] text-8xl transition-transform duration-500 group-hover:scale-105`}>
                        {featured.emoji}
                      </div>
                      <div className="p-7 flex flex-col justify-center">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-xs font-medium px-2.5 py-1 rounded-lg gradient-bg-subtle text-primary">{featured.category}</span>
                          {featured.tag && (
                            <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400">{featured.tag}</span>
                          )}
                        </div>
                        <h2 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">{featured.title}</h2>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4">{featured.excerpt}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1"><User className="h-3 w-3" />{featured.author}</span>
                            <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{featured.readTime}</span>
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary group-hover:gap-2 transition-all">
                            Read <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>

                {/* Post grid — all clickable */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {rest.map((post, i) => (
                    <motion.div key={post.slug} {...fadeUp(i * 0.07)}>
                      <Link
                        to={`/blog/${post.slug}`}
                        className="flex flex-col bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:shadow-primary/[0.05] transition-all duration-300 group h-full"
                      >
                        <div className={`flex items-center justify-center bg-gradient-to-br ${post.coverGradient} h-28 text-5xl transition-transform duration-500 group-hover:scale-105`}>
                          {post.emoji}
                        </div>
                        <div className="p-5 flex flex-col flex-1">
                          <span className="text-[11px] font-medium px-2 py-0.5 rounded-md gradient-bg-subtle text-primary inline-flex items-center gap-1 mb-2 w-fit">
                            <Tag className="h-2.5 w-2.5" />{post.category}
                          </span>
                          <h3 className="font-semibold text-foreground mb-2 text-sm leading-snug group-hover:text-primary transition-colors flex-1">{post.title}</h3>
                          <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">{post.excerpt}</p>
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{post.readTime}</span>
                            <span className="flex items-center gap-1 text-primary font-medium group-hover:gap-2 transition-all">
                              Read <ArrowRight className="h-3 w-3" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default BlogPage;

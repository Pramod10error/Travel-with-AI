import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft, Clock, User, Calendar, Tag, ArrowRight,
  Share2, Twitter, Linkedin, Link2, CheckCircle2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { getPostBySlug, getRelatedPosts, type BlogSection } from "@/data/blogPosts";
import { useToast } from "@/hooks/use-toast";

// ── Animation ──────────────────────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20, filter: "blur(4px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] as const },
});

// ── Content Renderer ───────────────────────────────────────────────────────────
const renderSection = (section: BlogSection, idx: number) => {
  switch (section.type) {
    case "paragraph":
      return (
        <p key={idx} className="text-base text-muted-foreground leading-relaxed">
          {section.text}
        </p>
      );
    case "heading":
      return (
        <h2 key={idx} className="text-xl sm:text-2xl font-bold text-foreground mt-8 mb-3 first:mt-0">
          {section.text}
        </h2>
      );
    case "subheading":
      return (
        <h3 key={idx} className="text-lg font-semibold text-foreground mt-6 mb-2">
          {section.text}
        </h3>
      );
    case "bullet":
      return (
        <ul key={idx} className="space-y-2 my-1">
          {section.items.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground">
              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      );
    case "numbered":
      return (
        <ol key={idx} className="space-y-2.5 my-1">
          {section.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
              <span className="gradient-bg text-primary-foreground text-xs font-bold h-5 w-5 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                {i + 1}
              </span>
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ol>
      );
    case "callout":
      return (
        <div key={idx} className="bg-primary/5 border border-primary/20 rounded-2xl px-5 py-4 flex items-start gap-3">
          <span className="text-xl shrink-0">{section.icon}</span>
          <p className="text-sm text-foreground leading-relaxed">{section.text}</p>
        </div>
      );
    case "quote":
      return (
        <blockquote key={idx} className="border-l-4 border-primary pl-5 my-2">
          <p className="text-base italic text-foreground leading-relaxed mb-2">"{section.text}"</p>
          {section.attribution && (
            <cite className="text-xs text-muted-foreground not-italic">— {section.attribution}</cite>
          )}
        </blockquote>
      );
    case "divider":
      return <hr key={idx} className="border-border" />;
    default:
      return null;
  }
};

// ── Share Button ───────────────────────────────────────────────────────────────
const ShareSection = ({ title, slug }: { title: string; slug: string }) => {
  const { toast } = useToast();
  const url = `${window.location.origin}/blog/${slug}`;

  const copyLink = () => {
    navigator.clipboard.writeText(url).then(() => {
      toast({ title: "Link copied to clipboard!" });
    });
  };

  const shareTwitter = () =>
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`, "_blank");

  const shareLinkedin = () =>
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, "_blank");

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-6 mt-6 border-t border-border">
      <div className="flex items-center gap-2 text-sm font-medium text-foreground">
        <Share2 className="h-4 w-4 text-primary" /> Share this article
      </div>
      <div className="flex items-center gap-2">
        <button onClick={shareTwitter} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-card border border-border text-xs font-medium text-muted-foreground hover:text-foreground hover:border-primary transition-colors">
          <Twitter className="h-3.5 w-3.5" /> Twitter
        </button>
        <button onClick={shareLinkedin} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-card border border-border text-xs font-medium text-muted-foreground hover:text-foreground hover:border-primary transition-colors">
          <Linkedin className="h-3.5 w-3.5" /> LinkedIn
        </button>
        <button onClick={copyLink} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-card border border-border text-xs font-medium text-muted-foreground hover:text-foreground hover:border-primary transition-colors">
          <Link2 className="h-3.5 w-3.5" /> Copy link
        </button>
      </div>
    </div>
  );
};

// ── Main Page ──────────────────────────────────────────────────────────────────
const BlogPostPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const post = slug ? getPostBySlug(slug) : undefined;

  if (!post) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center text-center section-padding py-32">
          <p className="text-6xl mb-6">📄</p>
          <h1 className="text-2xl font-bold text-foreground mb-3">Article not found</h1>
          <p className="text-muted-foreground mb-8">
            The article <strong>"{slug}"</strong> doesn't exist or has been removed.
          </p>
          <div className="flex gap-3 flex-wrap justify-center">
            <Button variant="outline" onClick={() => navigate(-1)} className="rounded-xl">
              <ArrowLeft className="mr-2 h-4 w-4" /> Go back
            </Button>
            <Button asChild className="gradient-bg text-primary-foreground border-0 rounded-xl">
              <Link to="/blog">Browse all articles</Link>
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const related = getRelatedPosts(post);

  return (
    <div className="min-h-screen bg-background">
      {/* SEO meta hints via title */}
      <title>{`${post.title} — TripSync AI Blog`}</title>

      <Navbar />

      {/* ── Cover ──────────────────────────────────────────────────────────── */}
      <div className={`pt-20 bg-gradient-to-br ${post.coverGradient}`}>
        <div className="container mx-auto max-w-3xl section-padding py-14">
          {/* Back */}
          <motion.button
            {...fadeUp(0)}
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 group"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" /> Back to Blog
          </motion.button>

          {/* Badges */}
          <motion.div {...fadeUp(0.05)} className="flex items-center gap-2 mb-4">
            <span className="text-xs font-medium px-2.5 py-1 rounded-lg gradient-bg-subtle text-primary flex items-center gap-1">
              <Tag className="h-3 w-3" /> {post.category}
            </span>
            {post.tag && (
              <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400">
                {post.tag}
              </span>
            )}
          </motion.div>

          {/* Title */}
          <motion.h1
            {...fadeUp(0.1)}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground mb-6 leading-tight"
          >
            {post.title}
          </motion.h1>

          {/* Meta row */}
          <motion.div {...fadeUp(0.15)} className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-full gradient-bg flex items-center justify-center text-primary-foreground text-xs font-bold">
                {post.author[0]}
              </div>
              <div>
                <p className="font-semibold text-foreground text-xs leading-none">{post.author}</p>
                <p className="text-[11px] mt-0.5">{post.authorRole}</p>
              </div>
            </div>
            <span className="h-4 w-px bg-border hidden sm:block" />
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" /> {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" /> {post.readTime} read
            </span>
          </motion.div>

          {/* Hero emoji */}
          <motion.div
            {...fadeUp(0.2)}
            className="mt-10 flex items-center justify-center h-48 rounded-3xl bg-background/40 backdrop-blur-sm border border-white/20 text-8xl shadow-xl"
          >
            {post.emoji}
          </motion.div>
        </div>
      </div>

      {/* ── Article body ───────────────────────────────────────────────────── */}
      <div className="container mx-auto max-w-3xl section-padding py-12">
        <div className="grid lg:grid-cols-[1fr_240px] gap-10 items-start">

          {/* Main content */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-5"
          >
            {/* Excerpt intro */}
            <p className="text-lg text-foreground font-medium leading-relaxed border-l-4 border-primary pl-4">
              {post.excerpt}
            </p>

            {/* Full content */}
            {post.content.map((section, idx) => renderSection(section, idx))}

            {/* Share */}
            <ShareSection title={post.title} slug={post.slug} />
          </motion.article>

          {/* Sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-24">
            {/* Author card */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="bg-card border border-border rounded-2xl p-5"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="h-10 w-10 rounded-full gradient-bg flex items-center justify-center text-primary-foreground font-bold shrink-0">
                  {post.author[0]}
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{post.author}</p>
                  <p className="text-xs text-muted-foreground">{post.authorRole}</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Part of the TripSync AI editorial team, writing about smarter travel, AI tools, and destination guides.
              </p>
            </motion.div>

            {/* Article meta */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.35 }}
              className="bg-card border border-border rounded-2xl p-5 space-y-3"
            >
              <p className="text-xs font-semibold text-foreground uppercase tracking-wide">Article info</p>
              {[
                { icon: <Calendar className="h-3.5 w-3.5" />, label: "Published", value: post.date },
                { icon: <Clock className="h-3.5 w-3.5" />, label: "Read time", value: post.readTime },
                { icon: <Tag className="h-3.5 w-3.5" />, label: "Category", value: post.category },
                { icon: <User className="h-3.5 w-3.5" />, label: "Author", value: post.author },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-muted-foreground">{item.icon}{item.label}</span>
                  <span className="font-medium text-foreground">{item.value}</span>
                </div>
              ))}
            </motion.div>

            {/* Plan CTA */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.4 }}
              className="bg-card border border-primary/20 rounded-2xl p-5"
            >
              <p className="text-sm font-semibold text-foreground mb-1.5">Ready to travel?</p>
              <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
                Generate a personalised AI itinerary for your next trip in seconds.
              </p>
              <Button asChild size="sm" className="w-full gradient-bg text-primary-foreground border-0 rounded-xl text-xs font-semibold">
                <Link to="/planner">
                  Plan a trip <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </Link>
              </Button>
            </motion.div>
          </aside>
        </div>

        {/* ── Related Articles ─────────────────────────────────────────────── */}
        {related.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16 pt-10 border-t border-border"
          >
            <h2 className="text-xl font-bold text-foreground mb-6">Related articles</h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {related.map((p, i) => (
                <Link
                  key={p.slug}
                  to={`/blog/${p.slug}`}
                  className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:shadow-primary/[0.05] transition-all duration-300 flex flex-col"
                >
                  <div className={`flex items-center justify-center bg-gradient-to-br ${p.coverGradient} h-28 text-5xl`}>
                    {p.emoji}
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-md gradient-bg-subtle text-primary inline-flex items-center gap-1 mb-2 w-fit">
                      <Tag className="h-2.5 w-2.5" /> {p.category}
                    </span>
                    <h3 className="font-semibold text-foreground text-sm leading-snug mb-2 flex-1">{p.title}</h3>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{p.readTime}</span>
                      <span className="flex items-center gap-1 text-primary group-hover:gap-2 transition-all font-medium">
                        Read <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.section>
        )}

        {/* Back to blog */}
        <div className="mt-10 flex justify-center">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to all articles
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BlogPostPage;

import { motion } from "framer-motion";
import { Shield, Lock, Users, AlertTriangle, CheckCircle2, Eye } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20, filter: "blur(4px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const SAFETY_TIPS = [
  "Research your destination's current travel advisories before booking.",
  "Share your itinerary with a trusted contact before departing.",
  "Keep digital copies of your passport and travel documents in the cloud.",
  "Purchase comprehensive travel insurance that covers medical emergencies.",
  "Register with your country's embassy for long international trips.",
  "Use a VPN on public Wi-Fi networks when accessing sensitive accounts.",
  "Carry emergency cash in a separate location from your wallet.",
  "Know the local emergency numbers (police, ambulance, fire) at your destination.",
];

const PRIVACY_ITEMS = [
  { icon: <Eye className="h-5 w-5" />, title: "What we collect", desc: "Email address, travel preferences you choose to share, and itineraries you explicitly save. We never access your device contacts or location without permission." },
  { icon: <Lock className="h-5 w-5" />, title: "How we protect it", desc: "All data is stored in Supabase with Row Level Security. Your data is encrypted at rest and in transit using TLS 1.3. Only you can access your own records." },
  { icon: <Shield className="h-5 w-5" />, title: "Who sees it", desc: "Your travel profile (if active) is visible to other authenticated users on the Find Buddy page. Your saved trips and personal details are never shared." },
  { icon: <Users className="h-5 w-5" />, title: "Your rights", desc: "You can delete your account and all associated data at any time from your profile settings. We honour GDPR and PDPB data requests within 30 days." },
];

const GUIDELINES = [
  { rule: "Be respectful", detail: "Treat every traveler with kindness, regardless of their background, nationality, or travel style." },
  { rule: "Be honest", detail: "Only share genuine travel plans. Misrepresenting your intentions when connecting with buddies is grounds for account suspension." },
  { rule: "No spam or solicitation", detail: "Don't use TripSync to advertise services, solicit money, or send unsolicited messages." },
  { rule: "Protect privacy", detail: "Don't share other users' personal information outside the platform without their explicit consent." },
  { rule: "No harmful content", detail: "Content that is discriminatory, hateful, or promotes illegal activity will be removed immediately." },
  { rule: "Report concerns", detail: "If you encounter behaviour that violates these guidelines, use the report button or contact safety@tripsync.ai." },
];

const SafetyPage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="pt-20">
      {/* Hero */}
      <section className="py-16 section-padding text-center bg-card border-b border-border">
        <div className="container mx-auto max-w-2xl">
          <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full gradient-bg-subtle text-primary text-sm font-medium mb-5">
            <Shield className="h-4 w-4" /> Safety & Privacy
          </motion.div>
          <motion.h1 {...fadeUp(0.05)} className="text-4xl font-extrabold tracking-tight text-foreground mb-4">
            Your safety is our <span className="gradient-text">top priority</span>
          </motion.h1>
          <motion.p {...fadeUp(0.1)} className="text-muted-foreground text-lg leading-relaxed">
            We're committed to keeping TripSync AI a safe, trustworthy, and respectful community for all travelers.
          </motion.p>
        </div>
      </section>

      {/* Travel Safety Tips */}
      <section className="py-16 section-padding">
        <div className="container mx-auto max-w-4xl">
          <motion.h2 {...fadeUp(0)} className="text-2xl font-bold text-foreground mb-2">Travel safety tips</motion.h2>
          <motion.p {...fadeUp(0.05)} className="text-muted-foreground mb-8 text-sm">General guidance to help you stay safe wherever you travel.</motion.p>
          <div className="grid sm:grid-cols-2 gap-3">
            {SAFETY_TIPS.map((tip, i) => (
              <motion.div key={i} {...fadeUp(i * 0.05)} className="flex items-start gap-3 bg-card border border-border rounded-xl p-4">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                <p className="text-sm text-muted-foreground leading-relaxed">{tip}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy */}
      <section className="py-16 section-padding bg-card border-y border-border">
        <div className="container mx-auto max-w-4xl">
          <motion.h2 {...fadeUp(0)} className="text-2xl font-bold text-foreground mb-2">Privacy policy summary</motion.h2>
          <motion.p {...fadeUp(0.05)} className="text-muted-foreground mb-8 text-sm">Plain-language summary. Full policy available on request.</motion.p>
          <div className="grid sm:grid-cols-2 gap-5">
            {PRIVACY_ITEMS.map((item, i) => (
              <motion.div key={item.title} {...fadeUp(i * 0.07)} className="bg-background border border-border rounded-2xl p-5">
                <div className="h-9 w-9 rounded-xl gradient-bg flex items-center justify-center text-primary-foreground mb-3">{item.icon}</div>
                <h3 className="font-semibold text-foreground mb-1.5 text-sm">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Guidelines */}
      <section className="py-16 section-padding">
        <div className="container mx-auto max-w-4xl">
          <motion.h2 {...fadeUp(0)} className="text-2xl font-bold text-foreground mb-2">Community guidelines</motion.h2>
          <motion.p {...fadeUp(0.05)} className="text-muted-foreground mb-8 text-sm">By using TripSync AI, you agree to these standards.</motion.p>
          <div className="space-y-3">
            {GUIDELINES.map((g, i) => (
              <motion.div key={g.rule} {...fadeUp(i * 0.06)} className="bg-card border border-border rounded-xl p-4 flex items-start gap-4">
                <div className="h-7 w-7 rounded-lg gradient-bg flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0">{i + 1}</div>
                <div>
                  <p className="font-semibold text-foreground text-sm mb-0.5">{g.rule}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{g.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Report CTA */}
      <section className="py-16 section-padding bg-card border-t border-border text-center">
        <div className="container mx-auto max-w-md">
          <motion.div {...fadeUp(0)} className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-amber-100 dark:bg-amber-900/30 text-amber-600 mb-5 mx-auto">
            <AlertTriangle className="h-7 w-7" />
          </motion.div>
          <motion.h2 {...fadeUp(0.05)} className="text-xl font-bold text-foreground mb-2">Report a concern</motion.h2>
          <motion.p {...fadeUp(0.1)} className="text-sm text-muted-foreground mb-6">
            Experienced or witnessed something that makes you feel unsafe? Our trust & safety team responds within 24 hours.
          </motion.p>
          <motion.div {...fadeUp(0.15)}>
            <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl gradient-bg text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity">
              <AlertTriangle className="h-4 w-4" /> Report an issue
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
    <Footer />
  </div>
);

export default SafetyPage;

import { motion } from "framer-motion";
import { Mail, MessageCircle, MapPin, Clock, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20, filter: "blur(4px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const TOPICS = ["General inquiry", "Bug report", "Feature request", "Press / Media", "Careers", "Safety concern", "Other"];

const INFO = [
  { icon: <Mail className="h-5 w-5" />, label: "Email", value: "hello@tripsync.ai", sub: "We respond within 24 hours" },
  { icon: <MessageCircle className="h-5 w-5" />, label: "Support", value: "support@tripsync.ai", sub: "Mon–Sat, 9am–6pm IST" },
  { icon: <MapPin className="h-5 w-5" />, label: "Headquarters", value: "Bangalore, India", sub: "Remote-first team globally" },
  { icon: <Clock className="h-5 w-5" />, label: "Response time", value: "< 24 hours", sub: "On business days" },
];

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", topic: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in all required fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setStatus("sending");
    // Submit to Supabase
    const { error: submitError } = await supabase
      .from("contact_messages")
      .insert([
        {
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.topic || "General inquiry",
          message: form.message.trim(),
        },
      ]);

    if (submitError) {
      console.error("Supabase insert error:", submitError);
      setError(`Failed to send message: ${submitError.message || "Please try again later."}`);
      setStatus("idle");
      return;
    }

    setStatus("sent");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20">
        {/* Hero */}
        <section className="py-16 section-padding text-center bg-card border-b border-border">
          <div className="container mx-auto max-w-xl">
            <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full gradient-bg-subtle text-primary text-sm font-medium mb-5">
              <MessageCircle className="h-4 w-4" /> Get in touch
            </motion.div>
            <motion.h1 {...fadeUp(0.05)} className="text-4xl font-extrabold tracking-tight text-foreground mb-4">
              We'd love to <span className="gradient-text">hear from you</span>
            </motion.h1>
            <motion.p {...fadeUp(0.1)} className="text-muted-foreground">
              Whether it's a question, feedback, or a press enquiry — our team is ready to help.
            </motion.p>
          </div>
        </section>

        <section className="py-16 section-padding">
          <div className="container mx-auto max-w-5xl">
            <div className="grid lg:grid-cols-5 gap-10">

              {/* Contact info */}
              <div className="lg:col-span-2 space-y-4">
                <motion.h2 {...fadeUp(0)} className="text-lg font-bold text-foreground mb-5">Contact information</motion.h2>
                {INFO.map((item, i) => (
                  <motion.div key={item.label} {...fadeUp(i * 0.07)} className="flex items-start gap-4 bg-card border border-border rounded-2xl p-4">
                    <div className="h-9 w-9 rounded-xl gradient-bg flex items-center justify-center text-primary-foreground shrink-0">{item.icon}</div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium mb-0.5">{item.label}</p>
                      <p className="font-semibold text-foreground text-sm">{item.value}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{item.sub}</p>
                    </div>
                  </motion.div>
                ))}

                <motion.div {...fadeUp(0.3)} className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-5 mt-2">
                  <p className="text-sm font-semibold text-foreground mb-1">Safety concerns</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    For urgent safety issues, email <span className="text-primary font-medium">safety@tripsync.ai</span>. We prioritise and respond within 2 hours.
                  </p>
                </motion.div>
              </div>

              {/* Contact form */}
              <motion.div {...fadeUp(0.1)} className="lg:col-span-3">
                {status === "sent" ? (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-card border border-emerald-200 dark:border-emerald-800 rounded-3xl p-10 text-center h-full flex flex-col items-center justify-center">
                    <CheckCircle2 className="h-14 w-14 text-emerald-500 mb-5" />
                    <h2 className="text-xl font-bold text-foreground mb-2">Message sent!</h2>
                    <p className="text-muted-foreground text-sm">Thank you for reaching out. We'll get back to you at <strong>{form.email}</strong> within 24 hours.</p>
                    <Button variant="outline" className="mt-6 rounded-xl" onClick={() => { setStatus("idle"); setForm({ name: "", email: "", topic: "", message: "" }); }}>
                      Send another message
                    </Button>
                  </motion.div>
                ) : (
                  <div className="bg-card border border-border rounded-3xl p-7">
                    <h2 className="text-lg font-bold text-foreground mb-5">Send us a message</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-1.5">Name <span className="text-destructive">*</span></label>
                          <input id="contact-name" type="text" value={form.name} onChange={set("name")} placeholder="Your full name"
                            className="w-full h-11 px-4 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-1.5">Email <span className="text-destructive">*</span></label>
                          <input id="contact-email" type="email" value={form.email} onChange={set("email")} placeholder="you@example.com"
                            className="w-full h-11 px-4 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Topic</label>
                        <select id="contact-topic" value={form.topic} onChange={set("topic")}
                          className="w-full h-11 px-4 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring text-muted-foreground">
                          <option value="">Select a topic…</option>
                          {TOPICS.map((t) => <option key={t} value={t}>{t}</option>)}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Message <span className="text-destructive">*</span></label>
                        <textarea id="contact-message" value={form.message} onChange={set("message")} rows={5} placeholder="Tell us how we can help…"
                          className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none" />
                      </div>

                      {error && (
                        <p className="flex items-center gap-2 text-sm text-destructive">
                          <AlertCircle className="h-4 w-4 shrink-0" /> {error}
                        </p>
                      )}

                      <Button id="contact-submit" type="submit" disabled={status === "sending"}
                        className="w-full gradient-bg text-primary-foreground border-0 hover:opacity-90 active:scale-[0.97] transition-all rounded-xl h-11 font-semibold">
                        {status === "sending"
                          ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending…</>
                          : <><Send className="mr-2 h-4 w-4" /> Send message</>}
                      </Button>
                    </form>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default ContactPage;

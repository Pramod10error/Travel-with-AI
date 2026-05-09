import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users, Search, MapPin, Calendar, Heart, Plus, Edit3,
  Loader2, AlertCircle, CheckCircle2, X, ChevronDown,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";
import type { Database } from "@/integrations/supabase/types";

type TravelProfile = Database["public"]["Tables"]["travel_profiles"]["Row"];

// ── Constants ─────────────────────────────────────────────────────────────────
const INTEREST_OPTIONS = ["Beach", "Adventure", "Culture", "Food", "Nature", "Nightlife", "Photography", "Shopping", "Trekking", "Wellness"];
const STYLE_OPTIONS = ["Budget", "Mid-Range", "Luxury", "Backpacker", "Family"];

// ── Helpers ───────────────────────────────────────────────────────────────────
const getInitial = (id: string) => id.slice(0, 2).toUpperCase();

const GRADIENT_VARIANTS = [
  "from-violet-500 to-indigo-500",
  "from-rose-500 to-pink-500",
  "from-emerald-500 to-teal-500",
  "from-amber-500 to-orange-500",
  "from-sky-500 to-cyan-500",
];

const avatarGradient = (id: string) =>
  GRADIENT_VARIANTS[id.charCodeAt(0) % GRADIENT_VARIANTS.length];

// ── Profile Form Component ────────────────────────────────────────────────────
interface ProfileFormProps {
  initial: Partial<TravelProfile> | null;
  onSave: (data: Omit<TravelProfile, "id" | "user_id" | "created_at" | "updated_at">) => Promise<void>;
  onClose: () => void;
  saving: boolean;
}

const ProfileForm = ({ initial, onSave, onClose, saving }: ProfileFormProps) => {
  const [destination, setDestination] = useState(initial?.destination ?? "");
  const [dates, setDates] = useState(initial?.travel_dates ?? "");
  const [style, setStyle] = useState(initial?.travel_style ?? "");
  const [bio, setBio] = useState(initial?.bio ?? "");
  const [interests, setInterests] = useState<string[]>(initial?.interests ?? []);
  const [error, setError] = useState("");

  const toggleInterest = (i: string) =>
    setInterests((prev) => prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) { setError("Destination is required."); return; }
    setError("");
    await onSave({
      destination: destination.trim(),
      travel_dates: dates.trim() || null,
      travel_style: style || null,
      bio: bio.trim() || null,
      interests: interests.length > 0 ? interests : null,
      is_active: true,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="bg-card border border-border rounded-2xl p-6 mb-8 shadow-lg shadow-primary/[0.04]"
    >
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-bold text-foreground">
          {initial ? "Edit your travel profile" : "Create your travel profile"}
        </h2>
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
          <X className="h-5 w-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Destination */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">
            Destination <span className="text-destructive">*</span>
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              id="buddy-destination"
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g. Bali, Indonesia"
              className="w-full h-11 pl-10 pr-4 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>

        {/* Dates */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Travel Dates</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              id="buddy-dates"
              type="text"
              value={dates}
              onChange={(e) => setDates(e.target.value)}
              placeholder="e.g. Jun 10–20, 2025"
              className="w-full h-11 pl-10 pr-4 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>

        {/* Travel Style */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Travel Style</label>
          <div className="flex flex-wrap gap-2">
            {STYLE_OPTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStyle(style === s ? "" : s)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all active:scale-95 ${
                  style === s
                    ? "gradient-bg text-primary-foreground shadow-sm"
                    : "border border-border text-muted-foreground hover:border-primary hover:text-foreground"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Interests */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Interests</label>
          <div className="flex flex-wrap gap-2">
            {INTEREST_OPTIONS.map((interest) => (
              <button
                key={interest}
                type="button"
                onClick={() => toggleInterest(interest)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all active:scale-95 ${
                  interests.includes(interest)
                    ? "gradient-bg text-primary-foreground shadow-sm"
                    : "border border-border text-muted-foreground hover:border-primary hover:text-foreground"
                }`}
              >
                {interest}
              </button>
            ))}
          </div>
        </div>

        {/* Bio */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">About you / Preferences</label>
          <textarea
            id="buddy-bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell other travelers a bit about yourself, your budget, travel vibe…"
            rows={3}
            className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
          />
        </div>

        {error && (
          <p className="flex items-center gap-2 text-sm text-destructive">
            <AlertCircle className="h-4 w-4 shrink-0" /> {error}
          </p>
        )}

        <div className="flex gap-3 pt-1">
          <Button
            type="submit"
            id="buddy-save"
            disabled={saving}
            className="gradient-bg text-primary-foreground border-0 hover:opacity-90 active:scale-[0.97] transition-all rounded-xl h-10 text-sm font-semibold"
          >
            {saving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving…</> : <><CheckCircle2 className="mr-2 h-4 w-4" /> Save profile</>}
          </Button>
          <Button type="button" variant="outline" onClick={onClose} className="rounded-xl h-10 text-sm">
            Cancel
          </Button>
        </div>
      </form>
    </motion.div>
  );
};

// ── Buddy Card Component ──────────────────────────────────────────────────────
const BuddyCard = ({ profile, index, isOwn }: { profile: TravelProfile; index: number; isOwn: boolean }) => (
  <motion.div
    key={profile.id}
    initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
    transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
    className={`bg-card rounded-2xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-lg hover:shadow-primary/[0.04] transition-all duration-300 ${
      isOwn ? "border-primary/30 ring-1 ring-primary/20" : "border-border"
    }`}
  >
    <div className="flex items-center gap-4">
      <div
        className={`h-12 w-12 rounded-full bg-gradient-to-br ${avatarGradient(profile.user_id)} flex items-center justify-center text-white font-bold text-sm shrink-0`}
      >
        {getInitial(profile.user_id)}
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <p className="font-semibold text-foreground text-sm">
            Traveler {profile.user_id.slice(0, 6)}
          </p>
          {isOwn && (
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full gradient-bg text-primary-foreground">
              You
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1 font-medium text-foreground">
            <MapPin className="h-3 w-3 text-primary" /> {profile.destination}
          </span>
          {profile.travel_dates && (
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" /> {profile.travel_dates}
            </span>
          )}
          {profile.travel_style && (
            <span className="px-1.5 py-0.5 rounded-md bg-muted text-muted-foreground font-medium">
              {profile.travel_style}
            </span>
          )}
        </div>
        {profile.interests && profile.interests.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {profile.interests.map((t) => (
              <span key={t} className="text-[11px] px-2 py-0.5 rounded-md gradient-bg-subtle text-primary font-medium">
                {t}
              </span>
            ))}
          </div>
        )}
        {profile.bio && (
          <p className="text-xs text-muted-foreground mt-2 leading-relaxed line-clamp-2">{profile.bio}</p>
        )}
      </div>
    </div>

    <div className="shrink-0">
      {!isOwn && (
        <Button size="sm" className="gradient-bg text-primary-foreground border-0 rounded-xl active:scale-95 text-xs h-8">
          <Users className="mr-1.5 h-3.5 w-3.5" /> Connect
        </Button>
      )}
    </div>
  </motion.div>
);

// ── Main Page ─────────────────────────────────────────────────────────────────
const BuddyPage = () => {
  const { user } = useAuth();
  const { toast } = useToast();

  const [profiles, setProfiles] = useState<TravelProfile[]>([]);
  const [ownProfile, setOwnProfile] = useState<TravelProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [searchDest, setSearchDest] = useState("");
  const [searchDates, setSearchDates] = useState("");
  const [filterStyle, setFilterStyle] = useState("");

  // ── Fetch all active profiles ──────────────────────────────────────────────
  const fetchProfiles = useCallback(async () => {
    setLoading(true);
    setFetchError(null);
    try {
      const { data, error } = await supabase
        .from("travel_profiles")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false });

      if (error) {
        if (error.message?.toLowerCase().includes("does not exist") || error.code === "42P01") {
          setFetchError("table_missing");
        } else {
          setFetchError(error.message);
        }
        return;
      }

      setProfiles(data ?? []);
      if (user) {
        const own = (data ?? []).find((p) => p.user_id === user.id) ?? null;
        setOwnProfile(own);
      }
    } catch (err: any) {
      setFetchError(err?.message ?? "Network error");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { fetchProfiles(); }, [fetchProfiles]);

  // ── Upsert travel profile ──────────────────────────────────────────────────
  const handleSave = async (
    formData: Omit<TravelProfile, "id" | "user_id" | "created_at" | "updated_at">
  ) => {
    if (!user) {
      toast({ title: "Please sign in to create a profile", variant: "destructive" });
      return;
    }

    setSaving(true);
    try {
      if (ownProfile) {
        // UPDATE existing row
        const { error } = await supabase
          .from("travel_profiles")
          .update({ ...formData, updated_at: new Date().toISOString() })
          .eq("id", ownProfile.id)
          .eq("user_id", user.id);

        if (error) throw error;
        toast({ title: "Profile updated ✓" });
      } else {
        // INSERT new row
        const { error } = await supabase
          .from("travel_profiles")
          .insert({ ...formData, user_id: user.id });

        if (error) throw error;
        toast({ title: "Profile created! 🎉 Other travelers can now find you." });
      }

      setShowForm(false);
      await fetchProfiles();
    } catch (err: any) {
      toast({ title: "Failed to save", description: err?.message ?? "Unknown error", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  // ── Delete / deactivate own profile ───────────────────────────────────────
  const handleDeactivate = async () => {
    if (!ownProfile || !user) return;
    const { error } = await supabase
      .from("travel_profiles")
      .update({ is_active: false, updated_at: new Date().toISOString() })
      .eq("id", ownProfile.id)
      .eq("user_id", user.id);

    if (error) {
      toast({ title: "Error removing profile", variant: "destructive" });
    } else {
      toast({ title: "Profile removed" });
      await fetchProfiles();
    }
  };

  // ── Filter ─────────────────────────────────────────────────────────────────
  const filtered = profiles.filter((p) => {
    const destMatch = !searchDest || p.destination.toLowerCase().includes(searchDest.toLowerCase());
    const dateMatch = !searchDates || (p.travel_dates ?? "").toLowerCase().includes(searchDates.toLowerCase());
    const styleMatch = !filterStyle || p.travel_style === filterStyle;
    return destMatch && dateMatch && styleMatch;
  });

  const otherProfiles = filtered.filter((p) => p.user_id !== user?.id);
  const myProfileFiltered = filtered.find((p) => p.user_id === user?.id) ?? null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16 section-padding">
        <div className="container mx-auto max-w-4xl">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full gradient-bg-subtle text-primary text-sm font-medium mb-4">
              <Heart className="h-4 w-4" /> Smart Matching
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3">
              Find your <span className="gradient-text">travel buddy</span>
            </h1>
            <p className="text-muted-foreground">Connect with like-minded travelers heading your way.</p>
          </motion.div>

          {/* Auth CTA (unauthenticated) */}
          {!user && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card border border-primary/20 rounded-2xl p-5 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4"
            >
              <div>
                <p className="font-semibold text-foreground mb-0.5">Want to be found by other travelers?</p>
                <p className="text-sm text-muted-foreground">Sign in to create your travel profile and connect.</p>
              </div>
              <Button asChild className="gradient-bg text-primary-foreground border-0 rounded-xl shrink-0">
                <Link to="/auth">Sign in / Sign up</Link>
              </Button>
            </motion.div>
          )}

          {/* My Profile bar (authenticated) */}
          {user && !showForm && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card border border-border rounded-2xl p-4 mb-8 flex flex-col sm:flex-row items-center justify-between gap-3"
            >
              {ownProfile ? (
                <>
                  <div className="flex items-center gap-3">
                    <div className={`h-10 w-10 rounded-full bg-gradient-to-br ${avatarGradient(user.id)} flex items-center justify-center text-white font-bold text-sm`}>
                      {getInitial(user.id)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground flex items-center gap-2">
                        Your profile is live
                        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      </p>
                      <p className="text-xs text-muted-foreground">
                        <MapPin className="inline h-3 w-3 mr-0.5" />{ownProfile.destination}
                        {ownProfile.travel_dates && ` · ${ownProfile.travel_dates}`}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => setShowForm(true)} className="rounded-xl text-xs h-8">
                      <Edit3 className="mr-1.5 h-3.5 w-3.5" /> Edit
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleDeactivate} className="rounded-xl text-xs h-8 text-destructive hover:text-destructive hover:border-destructive">
                      Remove
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-sm text-muted-foreground">You haven't created a travel profile yet.</p>
                  <Button size="sm" onClick={() => setShowForm(true)} className="gradient-bg text-primary-foreground border-0 rounded-xl text-xs h-8">
                    <Plus className="mr-1.5 h-3.5 w-3.5" /> Create profile
                  </Button>
                </>
              )}
            </motion.div>
          )}

          {/* Profile form */}
          <AnimatePresence>
            {showForm && (
              <ProfileForm
                initial={ownProfile}
                onSave={handleSave}
                onClose={() => setShowForm(false)}
                saving={saving}
              />
            )}
          </AnimatePresence>

          {/* Search & filter */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col sm:flex-row gap-3 mb-6"
          >
            <div className="relative flex-1">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                value={searchDest}
                onChange={(e) => setSearchDest(e.target.value)}
                placeholder="Filter by destination…"
                className="w-full h-11 pl-10 pr-4 rounded-xl border border-input bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="relative w-full sm:w-44">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                value={searchDates}
                onChange={(e) => setSearchDates(e.target.value)}
                placeholder="Filter by dates…"
                className="w-full h-11 pl-10 pr-4 rounded-xl border border-input bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="relative w-full sm:w-40">
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <select
                value={filterStyle}
                onChange={(e) => setFilterStyle(e.target.value)}
                className="w-full h-11 pl-3 pr-8 rounded-xl border border-input bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring appearance-none text-muted-foreground"
              >
                <option value="">All styles</option>
                {STYLE_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </motion.div>

          {/* Results */}
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-card rounded-2xl border border-border p-5 animate-pulse">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-muted" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-muted rounded w-1/4" />
                      <div className="h-3 bg-muted rounded w-1/3" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : fetchError === "table_missing" ? (
            <div className="text-center py-20">
              <AlertCircle className="h-10 w-10 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Database not set up yet</h3>
              <p className="text-sm text-muted-foreground">
                Run <code className="bg-muted px-1.5 py-0.5 rounded text-xs">supabase/seed.sql</code> in your Supabase dashboard to enable this feature.
              </p>
            </div>
          ) : fetchError ? (
            <div className="text-center py-20">
              <AlertCircle className="h-10 w-10 text-destructive mx-auto mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Failed to load profiles</h3>
              <p className="text-sm text-muted-foreground mb-4">{fetchError}</p>
              <Button variant="outline" onClick={fetchProfiles} className="rounded-xl">Retry</Button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Own profile at top when filtered */}
              {myProfileFiltered && (
                <BuddyCard profile={myProfileFiltered} index={0} isOwn={true} />
              )}

              {/* Other profiles */}
              {otherProfiles.length === 0 && !myProfileFiltered ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-20"
                >
                  <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No travel buddies found</h3>
                  <p className="text-muted-foreground mb-6 text-sm">
                    {searchDest || searchDates || filterStyle
                      ? "Try adjusting your filters."
                      : "Be the first to create a travel profile!"}
                  </p>
                  {user && !ownProfile && (
                    <Button onClick={() => setShowForm(true)} className="gradient-bg text-primary-foreground border-0 rounded-xl">
                      <Plus className="mr-2 h-4 w-4" /> Create your profile
                    </Button>
                  )}
                </motion.div>
              ) : (
                otherProfiles.map((p, i) => (
                  <BuddyCard key={p.id} profile={p} index={myProfileFiltered ? i + 1 : i} isOwn={false} />
                ))
              )}

              {/* Count */}
              {(otherProfiles.length > 0 || myProfileFiltered) && (
                <p className="text-center text-xs text-muted-foreground pt-2">
                  {filtered.length} {filtered.length === 1 ? "traveler" : "travelers"} found
                </p>
              )}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default BuddyPage;

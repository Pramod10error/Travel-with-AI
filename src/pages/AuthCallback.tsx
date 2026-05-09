import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const AuthCallback = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    // Supabase client automatically parses the URL hash and sets the session.
    // We just need to wait a brief moment for it to complete and then redirect.
    supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" || session) {
        toast({ title: "Welcome! 👋", description: "Successfully signed in." });
        navigate("/planner", { replace: true });
      }
    });

    // Fallback: if no auth state change event fires within a few seconds,
    // check session directly.
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        navigate("/planner", { replace: true });
      } else {
        // If there's an error or no session, redirect back to auth
        const hash = window.location.hash;
        if (hash && hash.includes("error_description")) {
          // parse error from hash
          const params = new URLSearchParams(hash.substring(1));
          toast({ 
            title: "Authentication failed", 
            description: params.get("error_description")?.replace(/\+/g, ' ') || "An error occurred", 
            variant: "destructive" 
          });
          navigate("/auth", { replace: true });
        }
      }
    };

    checkSession();
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
      <p className="text-muted-foreground text-sm">Completing sign in...</p>
    </div>
  );
};

export default AuthCallback;

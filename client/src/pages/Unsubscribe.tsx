import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Unsubscribe() {
  const [location] = useLocation();
  const [token, setToken] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [email, setEmail] = useState<string | null>(null);

  // Extract token from query string
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get("token");
    setToken(t);
  }, [location]);

  const unsubMut = trpc.newsletter.unsubscribe.useMutation({
    onSuccess: (data) => {
      setDone(true);
      setEmail(data.email);
    },
  });

  // Auto-trigger on mount once token is available
  useEffect(() => {
    if (token && token !== "preview" && !done && !unsubMut.isPending && !unsubMut.isError) {
      unsubMut.mutate({ token });
    }
  }, [token]);

  if (!token || token === "preview") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center max-w-md p-8">
          <XCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-xl font-semibold mb-2">Invalid Link</h1>
          <p className="text-muted-foreground text-sm mb-6">
            This unsubscribe link is invalid or has already been used.
          </p>
          <Link href="/">
            <Button variant="outline">Go to Homepage</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (unsubMut.isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground text-sm">Processing your request…</p>
        </div>
      </div>
    );
  }

  if (unsubMut.isError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center max-w-md p-8">
          <XCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
          <h1 className="text-xl font-semibold mb-2">Something went wrong</h1>
          <p className="text-muted-foreground text-sm mb-6">
            {unsubMut.error?.message ?? "Unable to process your unsubscribe request."}
          </p>
          <Link href="/">
            <Button variant="outline">Go to Homepage</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (done) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center max-w-md p-8">
          <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
          <h1 className="text-xl font-semibold mb-2">You've been unsubscribed</h1>
          <p className="text-muted-foreground text-sm mb-6">
            {email ? (
              <>
                <strong>{email}</strong> has been removed from the JCP newsletter.
                You will no longer receive performance updates.
              </>
            ) : (
              "You have been successfully unsubscribed from the JCP newsletter."
            )}
          </p>
          <Link href="/">
            <Button variant="outline">Go to Homepage</Button>
          </Link>
        </div>
      </div>
    );
  }

  return null;
}

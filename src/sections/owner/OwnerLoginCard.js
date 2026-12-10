import { useState } from "react";
import { AlertCircle, Eye, EyeOff, Lock, ShieldCheck } from "lucide-react";
import ActionButton from "@/components/ui/ActionButton";

export default function OwnerLoginCard({ configured, storageMode, onSuccess }) {
  const [username, setUsername] = useState("owner");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!password) {
      setError("Please enter the owner password.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/owner/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error || "Sign-in failed.");
        setLoading(false);
        return;
      }
      onSuccess();
    } catch {
      setError("Network error while signing in.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md bg-white rounded-[14px] border border-line shadow-lift overflow-hidden">
        <div className="bg-navy text-white p-6 sm:p-7 space-y-2 border-b border-white/10">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
            <Lock className="w-3.5 h-3.5" />
            <span>Protected Access</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white">
            Sky Work Owner Portal
          </h1>
          <p className="text-xs text-white/75 leading-relaxed">
            Sign in to view incoming client queries, follow up with buyers, and manage blog articles and gallery media.
          </p>
        </div>

        <div className="p-6 sm:p-7 space-y-5">
          {!configured && (
            <div className="p-3.5 rounded-card bg-sand border border-gold/40 text-xs text-navy space-y-1.5">
              <div className="font-bold flex items-center gap-1.5 text-gold">
                <ShieldCheck className="w-4 h-4" />
                <span>Environment Configuration Required</span>
              </div>
              <p className="text-muted leading-relaxed">
                Set <code className="bg-white px-1 py-0.5 rounded border border-line text-navy">OWNER_PORTAL_PASSWORD</code> in Vercel Environment Variables (or <code className="bg-white px-1 py-0.5 rounded border border-line text-navy">.env.local</code> locally) and redeploy before signing in.
              </p>
            </div>
          )}

          {error && (
            <div className="flex items-start gap-2 text-xs font-semibold text-error bg-error/10 border border-error/25 px-3.5 py-2.5 rounded-card">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-navy mb-1">
                Owner Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                className="w-full px-3.5 py-2.5 rounded-card border border-line bg-sand/50 text-sm text-ink focus:outline-none focus:border-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy mb-1">
                Owner Password *
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  placeholder="Enter owner password"
                  className="w-full pl-3.5 pr-10 py-2.5 rounded-card border border-line bg-sand/50 text-sm text-ink focus:outline-none focus:border-navy"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  aria-label={showPass ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-navy p-1"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <ActionButton
              type="submit"
              disabled={loading || !configured}
              size="lg"
              className="w-full"
            >
              <Lock className="w-4 h-4" />
              <span>{loading ? "Signing In..." : "Access Owner Portal"}</span>
            </ActionButton>
          </form>

          <div className="text-[11px] text-muted text-center border-t border-line pt-4">
            Storage mode: <strong className="text-navy">{storageMode}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

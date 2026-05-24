"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export default function SignupPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"contributor" | "maintainer">("contributor");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name || !email || !password) return setError("All fields are required");
    if (password.length < 6) return setError("Password must be at least 6 characters");
    setLoading(true);
    try {
      // Register then auto-login
      await api.auth.signup({ name, email, password, role });
      const { token, user } = await api.auth.login({ email, password });
      login(token, user);
      router.push("/issues");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-56px)] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm animate-fade-up">
        {/* Brand mark */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-brand/10 border border-brand/20 flex items-center justify-center mx-auto mb-4">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <circle cx="11" cy="11" r="4" fill="#f97316" />
              <path d="M11 1v4M11 17v4M1 11h4M17 11h4" stroke="#f97316" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <h1 className="font-display text-2xl font-bold text-white mb-1">Create account</h1>
          <p className="text-zinc-500 text-sm">Join your team on DevPulse</p>
        </div>

        <div className="card p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3 animate-fade-in">
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" stroke="#f87171" strokeWidth="1.5" className="shrink-0 mt-0.5">
                  <circle cx="7.5" cy="7.5" r="5.5" />
                  <path d="M7.5 4.5v3M7.5 10h.01" strokeLinecap="round" />
                </svg>
                <span className="text-red-400 text-sm">{error}</span>
              </div>
            )}

            <div>
              <label className="label">Full Name</label>
              <input
                className="input-field"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
              />
            </div>

            <div>
              <label className="label">Email</label>
              <input
                type="email"
                className="input-field"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>

            <div>
              <label className="label">Password</label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  className="input-field pr-10"
                  placeholder="Min. 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5Z" />
                    <circle cx="8" cy="8" r="2" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Role */}
            <div>
              <label className="label">Role</label>
              <div className="grid grid-cols-2 gap-2">
                {(["contributor", "maintainer"] as const).map((r) => (
                  <button
                    type="button"
                    key={r}
                    onClick={() => setRole(r)}
                    className={`p-3 rounded-xl border text-left transition-all duration-150 ${
                      role === r
                        ? r === "contributor"
                          ? "bg-zinc-700/60 border-zinc-500 text-zinc-100"
                          : "bg-violet-500/10 border-violet-500/30 text-violet-300"
                        : "bg-zinc-800/40 border-zinc-700/60 text-zinc-500 hover:border-zinc-600"
                    }`}
                  >
                    <div className="text-base mb-0.5">{r === "contributor" ? "👤" : "🛡️"}</div>
                    <div className="font-semibold text-[13px] capitalize">{r}</div>
                    <div className="text-[10px] opacity-60 mt-0.5">
                      {r === "contributor" ? "Create & edit own issues" : "Manage all issues"}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center mt-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 1v2M7 11v2M1 7h2M11 7h2" strokeLinecap="round" />
                  </svg>
                  Creating account…
                </>
              ) : "Create Account"}
            </button>
          </form>
        </div>

        <p className="text-center text-zinc-600 text-sm mt-5">
          Already have an account?{" "}
          <Link href="/login" className="text-brand hover:text-brand-light transition-colors font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

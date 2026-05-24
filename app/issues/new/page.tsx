"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { IssueType } from "@/lib/types";
import { useAuth } from "@/context/AuthContext";

export default function NewIssuePage() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<IssueType>("bug");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, isLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) return setError("Title is required");
    if (title.length > 150) return setError("Title must not exceed 150 characters");
    if (description.trim().length < 20) return setError("Description must be at least 20 characters");

    setSubmitting(true);
    try {
      const issue = await api.issues.create({ title, description, type });
      router.push(`/issues/${issue.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create issue");
      setSubmitting(false);
    }
  };

  if (isLoading) return null;
  if (!isAuthenticated) return null;

  const charCount = title.length;
  const descCount = description.length;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10 animate-fade-up">
      {/* Back */}
      <Link href="/issues" className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-300 text-[13px] font-mono mb-8 transition-colors group">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" className="group-hover:-translate-x-0.5 transition-transform">
          <path d="M9 2L4 7l5 5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        All Issues
      </Link>

      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-white tracking-tight mb-1">
          New Issue
        </h1>
        <p className="text-zinc-500 text-sm">Report a bug or request a new feature</p>
      </div>

      <div className="card p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Error */}
          {error && (
            <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3 animate-fade-in">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#f87171" strokeWidth="1.5" className="shrink-0 mt-0.5">
                <circle cx="8" cy="8" r="6" />
                <path d="M8 5v3M8 11h.01" strokeLinecap="round" />
              </svg>
              <span className="text-red-400 text-sm">{error}</span>
            </div>
          )}

          {/* Type selector */}
          <div>
            <label className="label">Issue Type</label>
            <div className="grid grid-cols-2 gap-3">
              {(["bug", "feature_request"] as IssueType[]).map((t) => (
                <button
                  type="button"
                  key={t}
                  onClick={() => setType(t)}
                  className={`flex items-center gap-3 p-4 rounded-xl border text-left transition-all duration-150 ${
                    type === t
                      ? t === "bug"
                        ? "bg-red-500/10 border-red-500/30 text-red-300"
                        : "bg-violet-500/10 border-violet-500/30 text-violet-300"
                      : "bg-zinc-800/40 border-zinc-700/60 text-zinc-400 hover:border-zinc-600"
                  }`}
                >
                  <span className="text-xl">{t === "bug" ? "🐛" : "✨"}</span>
                  <div>
                    <div className="font-semibold text-sm capitalize">
                      {t === "bug" ? "Bug" : "Feature Request"}
                    </div>
                    <div className="text-[11px] opacity-70 mt-0.5">
                      {t === "bug" ? "Something isn't working" : "New idea or enhancement"}
                    </div>
                  </div>
                  {type === t && (
                    <svg className="ml-auto shrink-0" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 8l4 4 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Title */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="label !mb-0">Title</label>
              <span className={`text-[11px] font-mono ${charCount > 140 ? "text-amber-400" : "text-zinc-600"}`}>
                {charCount}/150
              </span>
            </div>
            <input
              className="input-field"
              placeholder="Short, descriptive headline for the issue"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={150}
            />
          </div>

          {/* Description */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="label !mb-0">Description</label>
              <span className={`text-[11px] font-mono ${descCount < 20 && descCount > 0 ? "text-amber-400" : "text-zinc-600"}`}>
                {descCount < 20 ? `${20 - descCount} more chars needed` : `${descCount} chars`}
              </span>
            </div>
            <textarea
              className="input-field min-h-[140px] resize-y"
              placeholder="Detailed explanation of the problem or suggestion. Include steps to reproduce, expected behavior, or context."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Submit */}
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={submitting} className="btn-primary flex-1 justify-center">
              {submitting ? (
                <>
                  <svg className="animate-spin" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 1v2M7 11v2M1 7h2M11 7h2M2.5 2.5l1.5 1.5M10 10l1.5 1.5M10 4l1.5-1.5M2.5 11.5L4 10" strokeLinecap="round" />
                  </svg>
                  Creating…
                </>
              ) : (
                <>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 1v12M1 7h12" strokeLinecap="round" />
                  </svg>
                  Create Issue
                </>
              )}
            </button>
            <Link href="/issues" className="btn-secondary">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

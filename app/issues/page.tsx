"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { Issue, IssueFilters } from "@/lib/types";
import IssueCard from "@/components/IssueCard";
import { useAuth } from "@/context/AuthContext";

const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
];
const typeOptions = [
  { value: "", label: "All Types" },
  { value: "bug", label: "Bug" },
  { value: "feature_request", label: "Feature Request" },
];
const statusOptions = [
  { value: "", label: "All Statuses" },
  { value: "open", label: "Open" },
  { value: "in_progress", label: "In Progress" },
  { value: "resolved", label: "Resolved" },
];

export default function IssuesPage() {
  const { isAuthenticated } = useAuth();
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState<IssueFilters>({ sort: "newest" });

  const fetchIssues = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const data = await api.issues.getAll(filters);
      setIssues(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load issues");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchIssues();
  }, [fetchIssues]);

  const updateFilter = (key: keyof IssueFilters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const selectClass =
    "bg-zinc-900 border border-zinc-700 text-zinc-300 text-[13px] rounded-lg px-3 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all cursor-pointer";

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 animate-fade-up">
        <div>
          <h1 className="font-display text-3xl font-bold text-white tracking-tight mb-1">
            Issues
          </h1>
          <p className="text-zinc-500 text-sm">
            Track bugs and feature requests across your project
          </p>
        </div>
        {isAuthenticated && (
          <Link href="/issues/new" className="btn-primary shrink-0">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 1v12M1 7h12" strokeLinecap="round" />
            </svg>
            New Issue
          </Link>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-6 p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl animate-fade-up" style={{ animationDelay: "0.05s" }}>
        <span className="text-zinc-600 text-xs font-mono uppercase tracking-widest">Filter</span>

        <select
          value={filters.sort}
          onChange={(e) => updateFilter("sort", e.target.value)}
          className={selectClass}
        >
          {sortOptions.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        <select
          value={filters.type}
          onChange={(e) => updateFilter("type", e.target.value)}
          className={selectClass}
        >
          {typeOptions.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        <select
          value={filters.status}
          onChange={(e) => updateFilter("status", e.target.value)}
          className={selectClass}
        >
          {statusOptions.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        {(filters.type || filters.status) && (
          <button
            onClick={() => setFilters({ sort: "newest" })}
            className="text-[12px] text-zinc-500 hover:text-zinc-300 font-mono transition-colors ml-1"
          >
            Clear ×
          </button>
        )}

        <span className="ml-auto text-zinc-600 text-[12px] font-mono">
          {!loading && `${issues.length} issue${issues.length !== 1 ? "s" : ""}`}
        </span>
      </div>

      {/* Content */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="card p-5 animate-pulse" style={{ animationDelay: `${i * 0.05}s` }}>
              <div className="flex gap-2 mb-3">
                <div className="h-5 w-14 bg-zinc-800 rounded" />
                <div className="h-5 w-20 bg-zinc-800 rounded ml-auto" />
              </div>
              <div className="h-4 w-4/5 bg-zinc-800 rounded mb-2" />
              <div className="h-3 w-full bg-zinc-800/60 rounded mb-1" />
              <div className="h-3 w-3/5 bg-zinc-800/60 rounded mb-4" />
              <div className="h-3 w-2/5 bg-zinc-800/40 rounded" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="text-center py-20">
          <div className="text-red-400 text-sm mb-2">⚠ {error}</div>
          <button onClick={fetchIssues} className="btn-secondary text-xs mt-2">Retry</button>
        </div>
      ) : issues.length === 0 ? (
        <div className="text-center py-24 animate-fade-in">
          <div className="w-16 h-16 bg-zinc-800/60 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#52525b" strokeWidth="1.5">
              <circle cx="14" cy="14" r="10" />
              <path d="M14 9v5M14 18h.01" strokeLinecap="round" />
            </svg>
          </div>
          <h3 className="text-zinc-300 font-semibold mb-1">No issues found</h3>
          <p className="text-zinc-600 text-sm">
            {filters.type || filters.status ? "Try clearing your filters" : "Be the first to report an issue"}
          </p>
          {isAuthenticated && (
            <Link href="/issues/new" className="btn-primary mt-5 inline-flex">
              Create Issue
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {issues.map((issue, i) => (
            <div
              key={issue.id}
              className="animate-fade-up"
              style={{ animationDelay: `${i * 0.04}s`, opacity: 0, animationFillMode: "forwards" }}
            >
              <IssueCard issue={issue} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

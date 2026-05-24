"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { Issue, IssueStatus, IssueType } from "@/lib/types";
import { useAuth } from "@/context/AuthContext";

const typeStyle: Record<IssueType, string> = {
  bug: "bg-red-500/10 text-red-400 border border-red-500/20",
  feature_request: "bg-violet-500/10 text-violet-400 border border-violet-500/20",
};
const typeLabel: Record<IssueType, string> = {
  bug: "Bug",
  feature_request: "Feature Request",
};
const statusStyle: Record<IssueStatus, { badge: string; dot: string }> = {
  open: { badge: "bg-blue-500/10 text-blue-400 border border-blue-500/20", dot: "bg-blue-400" },
  in_progress: { badge: "bg-amber-500/10 text-amber-400 border border-amber-500/20", dot: "bg-amber-400" },
  resolved: { badge: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20", dot: "bg-emerald-400" },
};
const statusLabel: Record<IssueStatus, string> = {
  open: "Open",
  in_progress: "In Progress",
  resolved: "Resolved",
};

export default function IssueDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { user, isAuthenticated, isMaintainer } = useAuth();

  const [issue, setIssue] = useState<Issue | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);

  // Edit state
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [editType, setEditType] = useState<IssueType>("bug");
  const [editStatus, setEditStatus] = useState<IssueStatus>("open");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    api.issues
      .getById(id)
      .then((data) => {
        setIssue(data);
        setEditTitle(data.title);
        setEditDesc(data.description);
        setEditType(data.type);
        setEditStatus(data.status);
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load"))
      .finally(() => setLoading(false));
  }, [id]);

  const canEdit =
    isAuthenticated &&
    issue &&
    (isMaintainer ||
      (user?.id === issue.reporter?.id && issue.status === "open"));

  const handleSave = async () => {
    if (!issue) return;
    setSaving(true);
    setSaveError("");
    try {
      const payload: Parameters<typeof api.issues.update>[1] = {
        title: editTitle,
        description: editDesc,
        type: editType,
      };
      if (isMaintainer) payload.status = editStatus;
      const updated = await api.issues.update(id, payload);
      setIssue({ ...issue, ...updated });
      setEditing(false);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Delete this issue? This cannot be undone.")) return;
    setDeleting(true);
    try {
      await api.issues.delete(id);
      router.push("/issues");
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete");
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 animate-pulse">
        <div className="h-4 w-24 bg-zinc-800 rounded mb-8" />
        <div className="flex gap-2 mb-5">
          <div className="h-6 w-16 bg-zinc-800 rounded" />
          <div className="h-6 w-24 bg-zinc-800 rounded ml-auto" />
        </div>
        <div className="h-8 w-3/4 bg-zinc-800 rounded mb-4" />
        <div className="space-y-2">
          {[...Array(4)].map((_, i) => <div key={i} className="h-4 bg-zinc-800/60 rounded" />)}
        </div>
      </div>
    );
  }

  if (error || !issue) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <p className="text-red-400 mb-4">⚠ {error || "Issue not found"}</p>
        <Link href="/issues" className="btn-secondary">← Back to Issues</Link>
      </div>
    );
  }

  const st = statusStyle[issue.status];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 animate-fade-up">
      {/* Back */}
      <Link href="/issues" className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-300 text-[13px] font-mono mb-8 transition-colors group">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" className="group-hover:-translate-x-0.5 transition-transform">
          <path d="M9 2L4 7l5 5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        All Issues
      </Link>

      <div className="card p-6 sm:p-8">
        {/* Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-5">
          <span className={`text-[11px] font-mono font-medium px-2.5 py-1 rounded ${typeStyle[issue.type]}`}>
            {typeLabel[issue.type]}
          </span>
          <span className={`flex items-center gap-1.5 text-[11px] font-mono font-medium px-2.5 py-1 rounded ${st.badge}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
            {statusLabel[issue.status]}
          </span>
          <span className="text-zinc-600 text-[11px] font-mono ml-auto">#{issue.id}</span>
        </div>

        {/* Title / Edit */}
        {editing ? (
          <div className="space-y-4 mb-6">
            {saveError && (
              <div className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
                {saveError}
              </div>
            )}
            <div>
              <label className="label">Title</label>
              <input
                className="input-field"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                maxLength={150}
              />
            </div>
            <div>
              <label className="label">Description</label>
              <textarea
                className="input-field min-h-[120px] resize-y"
                value={editDesc}
                onChange={(e) => setEditDesc(e.target.value)}
                minLength={20}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Type</label>
                <select
                  className="input-field cursor-pointer"
                  value={editType}
                  onChange={(e) => setEditType(e.target.value as IssueType)}
                >
                  <option value="bug">Bug</option>
                  <option value="feature_request">Feature Request</option>
                </select>
              </div>
              {isMaintainer && (
                <div>
                  <label className="label">Status</label>
                  <select
                    className="input-field cursor-pointer"
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as IssueStatus)}
                  >
                    <option value="open">Open</option>
                    <option value="in_progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                  </select>
                </div>
              )}
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={handleSave} disabled={saving} className="btn-primary">
                {saving ? "Saving…" : "Save Changes"}
              </button>
              <button onClick={() => setEditing(false)} className="btn-secondary">
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <h1 className="font-display text-2xl font-bold text-white mb-4 leading-snug">
              {issue.title}
            </h1>
            <p className="text-zinc-400 text-sm leading-relaxed mb-8 whitespace-pre-wrap">
              {issue.description}
            </p>
          </>
        )}

        {/* Meta */}
        <div className="border-t border-zinc-800 pt-5 grid grid-cols-2 sm:grid-cols-3 gap-4">
          <div>
            <span className="label">Reporter</span>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center">
                <span className="text-[10px] font-bold text-zinc-400 uppercase">
                  {issue.reporter?.name?.[0] ?? "?"}
                </span>
              </div>
              <span className="text-zinc-300 text-sm">{issue.reporter?.name}</span>
            </div>
          </div>
          <div>
            <span className="label">Created</span>
            <span className="text-zinc-300 text-sm block mt-1">
              {new Date(issue.created_at).toLocaleDateString("en-US", {
                month: "short", day: "numeric", year: "numeric",
              })}
            </span>
          </div>
          <div>
            <span className="label">Updated</span>
            <span className="text-zinc-300 text-sm block mt-1">
              {new Date(issue.updated_at).toLocaleDateString("en-US", {
                month: "short", day: "numeric", year: "numeric",
              })}
            </span>
          </div>
        </div>

        {/* Actions */}
        {!editing && (canEdit || isMaintainer) && (
          <div className="flex gap-3 mt-6 pt-5 border-t border-zinc-800">
            {canEdit && (
              <button onClick={() => setEditing(true)} className="btn-secondary">
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M9.5 1.5L11.5 3.5L4.5 10.5H2.5V8.5L9.5 1.5Z" strokeLinejoin="round" />
                </svg>
                Edit
              </button>
            )}
            {isMaintainer && (
              <button onClick={handleDelete} disabled={deleting} className="btn-danger">
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M2 3.5h9M5 3.5V2h3v1.5M5.5 6v3.5M7.5 6v3.5" strokeLinecap="round" />
                  <rect x="2.5" y="3.5" width="8" height="7.5" rx="1" />
                </svg>
                {deleting ? "Deleting…" : "Delete"}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

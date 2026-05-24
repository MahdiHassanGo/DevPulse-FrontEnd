import Link from "next/link";
import { Issue, IssueType, IssueStatus } from "@/lib/types";

const typeConfig: Record<IssueType, { label: string; color: string }> = {
  bug: {
    label: "Bug",
    color: "bg-red-500/10 text-red-400 border border-red-500/20",
  },
  feature_request: {
    label: "Feature",
    color: "bg-violet-500/10 text-violet-400 border border-violet-500/20",
  },
};

const statusConfig: Record<IssueStatus, { label: string; color: string; dot: string }> = {
  open: {
    label: "Open",
    color: "bg-blue-500/10 text-blue-400 border border-blue-500/20",
    dot: "bg-blue-400",
  },
  in_progress: {
    label: "In Progress",
    color: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
    dot: "bg-amber-400",
  },
  resolved: {
    label: "Resolved",
    color: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    dot: "bg-emerald-400",
  },
};

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString();
}

export default function IssueCard({ issue }: { issue: Issue }) {
  const type = typeConfig[issue.type];
  const status = statusConfig[issue.status];

  return (
    <Link href={`/issues/${issue.id}`} className="block group">
      <article className="card p-5 transition-all duration-200 hover:border-zinc-700 hover:bg-zinc-900/80 group-hover:shadow-lg group-hover:shadow-black/20">
        {/* Top row: type + id */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className={`text-[11px] font-mono font-medium px-2 py-0.5 rounded ${type.color}`}>
              {type.label}
            </span>
            <span className="text-zinc-600 text-[11px] font-mono">#{issue.id}</span>
          </div>
          <span className={`flex items-center gap-1.5 text-[11px] font-medium px-2 py-0.5 rounded ${status.color}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
            {status.label}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-sm font-semibold text-zinc-100 leading-snug mb-2 line-clamp-1 group-hover:text-white transition-colors">
          {issue.title}
        </h3>

        {/* Description */}
        <p className="text-xs text-zinc-500 leading-relaxed line-clamp-2 mb-4">
          {issue.description}
        </p>

        {/* Bottom: reporter + date */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-zinc-700 flex items-center justify-center">
              <span className="text-[9px] font-bold text-zinc-300 uppercase">
                {issue.reporter?.name?.[0] ?? "?"}
              </span>
            </div>
            <span className="text-zinc-500 text-[11px]">
              {issue.reporter?.name ?? "Unknown"}
            </span>
          </div>
          <span className="text-zinc-600 text-[11px] font-mono">
            {timeAgo(issue.created_at)}
          </span>
        </div>
      </article>
    </Link>
  );
}

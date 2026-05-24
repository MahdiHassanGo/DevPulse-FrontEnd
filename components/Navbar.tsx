"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { user, isAuthenticated, isMaintainer, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/issues");
  };

  const isActive = (path: string) =>
    pathname === path || pathname.startsWith(path + "/");

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-[#09090b]/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/issues" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-7 h-7 rounded-md bg-brand flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="2.5" fill="white" />
              <path d="M7 1v2M7 11v2M1 7h2M11 7h2" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <span className="font-display font-bold text-[15px] text-white tracking-tight">
            DevPulse
          </span>
        </Link>

        {/* Nav */}
        <nav className="flex items-center gap-1">
          <Link
            href="/issues"
            className={`btn-ghost text-[13px] ${isActive("/issues") ? "text-white bg-zinc-800/60" : ""}`}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="1" y="1" width="5" height="5" rx="1" />
              <rect x="8" y="1" width="5" height="5" rx="1" />
              <rect x="1" y="8" width="5" height="5" rx="1" />
              <rect x="8" y="8" width="5" height="5" rx="1" />
            </svg>
            Issues
          </Link>

          {isAuthenticated && (
            <Link
              href="/issues/new"
              className={`btn-ghost text-[13px] ${isActive("/issues/new") ? "text-white bg-zinc-800/60" : ""}`}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M7 1v12M1 7h12" strokeLinecap="round" />
              </svg>
              New Issue
            </Link>
          )}
        </nav>

        {/* Auth area */}
        <div className="flex items-center gap-2 shrink-0">
          {isAuthenticated ? (
            <>
              {/* User badge */}
              <div className="hidden sm:flex items-center gap-2 bg-zinc-800/60 border border-zinc-700/60 rounded-lg px-3 py-1.5">
                <div className="w-5 h-5 rounded-full bg-brand/20 border border-brand/30 flex items-center justify-center">
                  <span className="text-brand text-[9px] font-bold font-mono uppercase">
                    {user?.name[0]}
                  </span>
                </div>
                <span className="text-zinc-300 text-[13px] font-medium max-w-[120px] truncate">
                  {user?.name}
                </span>
                <span
                  className={`text-[10px] font-mono font-medium px-1.5 py-0.5 rounded ${
                    isMaintainer
                      ? "bg-violet-500/15 text-violet-400 border border-violet-500/20"
                      : "bg-zinc-700/50 text-zinc-400 border border-zinc-600/30"
                  }`}
                >
                  {user?.role}
                </span>
              </div>
              <button onClick={handleLogout} className="btn-ghost text-[13px] text-red-400/80 hover:text-red-400 hover:bg-red-500/10">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 7h7M9 4.5L11.5 7 9 9.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M9 2H2.5A1.5 1.5 0 001 3.5v7A1.5 1.5 0 002.5 12H9" strokeLinecap="round" />
                </svg>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="btn-ghost text-[13px]">
                Login
              </Link>
              <Link href="/signup" className="btn-primary text-[13px] py-2 px-4">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Users,
  Wallet,
  UserSquare2,
  Building2,
  Target,
  LayoutDashboard,
  GraduationCap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SHEET_LABELS, SHEET_NAMES, SHEET_DESCRIPTIONS, SheetName } from "@/lib/googleSheets";

const SHEET_ICONS: Record<SheetName, React.ReactNode> = {
  PPDB_Master: <Users size={16} />,
  Keuangan_Master: <Wallet size={16} />,
  SDM_Master: <UserSquare2 size={16} />,
  Sarpras_Master: <Building2 size={16} />,
  Program_Strategis: <Target size={16} />,
};

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-50 flex w-60 flex-col border-r border-border bg-white">
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-border px-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900">
          <GraduationCap size={16} className="text-white" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900 leading-tight">Dashboard</p>
          <p className="text-[11px] text-slate-500 leading-tight">Sekolah</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {/* Overview */}
        <Link
          href="/"
          className={cn(
            "mb-1 flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
            pathname === "/"
              ? "bg-slate-900 text-white font-medium"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          )}
        >
          <LayoutDashboard size={16} />
          <span>Overview</span>
        </Link>

        {/* Divider */}
        <div className="my-3 px-3">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
            Data Sheets
          </p>
        </div>

        {/* Sheet links */}
        <ul className="space-y-0.5">
          {SHEET_NAMES.map((sheet) => {
            const isActive = pathname === `/${sheet}`;
            return (
              <li key={sheet}>
                <Link
                  href={`/${sheet}`}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                    isActive
                      ? "bg-slate-900 text-white font-medium"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  )}
                >
                  <span className="flex-shrink-0">{SHEET_ICONS[sheet]}</span>
                  <div className="min-w-0">
                    <p className="truncate leading-tight">{SHEET_LABELS[sheet]}</p>
                    <p
                      className={cn(
                        "truncate text-[10px] leading-tight",
                        isActive ? "text-slate-300" : "text-slate-400"
                      )}
                    >
                      {SHEET_DESCRIPTIONS[sheet]}
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="border-t border-border px-5 py-3">
        <p className="text-[11px] text-slate-400">
          Data dari Google Sheets
        </p>
      </div>
    </aside>
  );
}

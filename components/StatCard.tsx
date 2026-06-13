import { cn } from "@/lib/utils";
import Link from "next/link";

interface StatCardProps {
  title: string;
  description: string;
  count: number;
  icon: React.ReactNode;
  href: string;
}

export default function StatCard({ title, description, count, icon, href }: StatCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex flex-col gap-4 rounded-xl border border-border bg-white p-5",
        "hover:border-slate-300 hover:shadow-sm transition-all"
      )}
    >
      <div className="flex items-start justify-between">
        <div className="rounded-lg bg-slate-100 p-2.5 text-slate-600 group-hover:bg-slate-200 transition-colors">
          {icon}
        </div>
        <span className="text-2xl font-bold text-slate-900 tabular-nums">{count}</span>
      </div>
      <div>
        <p className="font-semibold text-slate-800 text-sm">{title}</p>
        <p className="text-xs text-slate-500 mt-0.5">{description}</p>
      </div>
    </Link>
  );
}

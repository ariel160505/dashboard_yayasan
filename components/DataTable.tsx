"use client";

import { useState, useMemo } from "react";
import { Search, ArrowUpDown, ArrowUp, ArrowDown, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface DataTableProps {
  headers: string[];
  rows: string[][];
  title: string;
  description?: string;
  lastFetched?: number;
}

type SortDirection = "asc" | "desc" | null;

export default function DataTable({
  headers,
  rows,
  title,
  description,
  lastFetched,
}: DataTableProps) {
  const [search, setSearch] = useState("");
  const [sortCol, setSortCol] = useState<number | null>(null);
  const [sortDir, setSortDir] = useState<SortDirection>(null);

  // Filter rows by search query
  const filtered = useMemo(() => {
    if (!search.trim()) return rows;
    const q = search.toLowerCase();
    return rows.filter((row) =>
      row.some((cell) => cell.toLowerCase().includes(q))
    );
  }, [rows, search]);

  // Sort filtered rows
  const sorted = useMemo(() => {
    if (sortCol === null || sortDir === null) return filtered;
    return [...filtered].sort((a, b) => {
      const av = a[sortCol] ?? "";
      const bv = b[sortCol] ?? "";

      // Cek apakah numerik
      const an = parseFloat(av.replace(/[^0-9.-]/g, ""));
      const bn = parseFloat(bv.replace(/[^0-9.-]/g, ""));
      const isNumeric = !isNaN(an) && !isNaN(bn) && av !== "" && bv !== "";

      let cmp: number;
      if (isNumeric) {
        cmp = an - bn;
      } else {
        cmp = av.localeCompare(bv, "id", { sensitivity: "base" });
      }
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [filtered, sortCol, sortDir]);

  function handleSort(colIdx: number) {
    if (sortCol !== colIdx) {
      setSortCol(colIdx);
      setSortDir("asc");
    } else if (sortDir === "asc") {
      setSortDir("desc");
    } else if (sortDir === "desc") {
      setSortCol(null);
      setSortDir(null);
    }
  }

  function SortIcon({ colIdx }: { colIdx: number }) {
    if (sortCol !== colIdx) return <ArrowUpDown size={13} className="ml-1 text-slate-400" />;
    if (sortDir === "asc") return <ArrowUp size={13} className="ml-1 text-slate-700" />;
    return <ArrowDown size={13} className="ml-1 text-slate-700" />;
  }

  const fetchedAt = lastFetched
    ? new Date(lastFetched).toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  if (headers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="mb-3 rounded-full bg-slate-100 p-4">
          <Search size={24} className="text-slate-400" />
        </div>
        <p className="font-medium text-slate-700">Sheet kosong</p>
        <p className="mt-1 text-sm text-slate-500">
          Tidak ada data di sheet ini atau sheet tidak ditemukan.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-semibold text-slate-900">{title}</h1>
        {description && (
          <p className="text-sm text-slate-500">{description}</p>
        )}
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Cari data…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-border bg-white py-2 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/20"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Stats */}
        <div className="flex items-center gap-3 text-[12px] text-slate-500">
          {search && (
            <span>
              <strong className="text-slate-700">{sorted.length}</strong> dari{" "}
              {rows.length} baris
            </span>
          )}
          {!search && (
            <span>
              <strong className="text-slate-700">{rows.length}</strong> baris
            </span>
          )}
          {fetchedAt && <span>· diperbarui {fetchedAt}</span>}
        </div>
      </div>

      {/* Table */}
      <div className="w-full overflow-x-auto rounded-xl border border-border">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50">
              {headers.map((header, i) => (
                <th
                  key={i}
                  onClick={() => handleSort(i)}
                  className={cn(
                    "whitespace-nowrap border-b border-border px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 cursor-pointer select-none",
                    "hover:bg-slate-100 transition-colors",
                    sortCol === i && "text-slate-800"
                  )}
                >
                  <span className="flex items-center">
                    {header}
                    <SortIcon colIdx={i} />
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 ? (
              <tr>
                <td
                  colSpan={headers.length}
                  className="px-4 py-12 text-center text-sm text-slate-500"
                >
                  Tidak ada data yang cocok dengan pencarian &quot;{search}&quot;
                </td>
              </tr>
            ) : (
              sorted.map((row, rowIdx) => (
                <tr
                  key={rowIdx}
                  className="border-b border-border last:border-0 hover:bg-slate-50 transition-colors"
                >
                  {headers.map((_, colIdx) => (
                    <td
                      key={colIdx}
                      className="px-4 py-3 text-slate-700 align-top"
                    >
                      <span className={cn(
                        "block",
                        row[colIdx] === "" && "text-slate-300 italic text-xs"
                      )}>
                        {row[colIdx] !== "" ? row[colIdx] : "—"}
                      </span>
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

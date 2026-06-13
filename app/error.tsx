"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 text-center px-4">
      <p className="text-5xl font-bold text-slate-200">Error</p>
      <h2 className="text-xl font-semibold text-slate-800">Gagal memuat data</h2>
      <p className="text-sm text-slate-500 max-w-sm">
        Terjadi kesalahan saat mengambil data dari Google Sheets. Periksa API key
        dan pastikan spreadsheet bersifat publik.
      </p>
      <p className="rounded bg-slate-100 px-3 py-1.5 font-mono text-xs text-slate-600">
        {error.message}
      </p>
      <div className="flex gap-3 mt-2">
        <button
          onClick={reset}
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm text-white hover:bg-slate-700 transition-colors"
        >
          Coba lagi
        </button>
        <Link
          href="/"
          className="rounded-lg border border-border bg-white px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
        >
          Kembali
        </Link>
      </div>
    </div>
  );
}

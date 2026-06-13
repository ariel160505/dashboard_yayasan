import Link from "next/link";
import Sidebar from "@/components/Sidebar";

export default function NotFound() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="ml-60 flex flex-1 flex-col items-center justify-center gap-4 text-center">
        <p className="text-6xl font-bold text-slate-200">404</p>
        <h2 className="text-xl font-semibold text-slate-800">Halaman tidak ditemukan</h2>
        <p className="text-sm text-slate-500">
          Sheet atau halaman yang kamu cari tidak tersedia.
        </p>
        <Link
          href="/"
          className="mt-2 rounded-lg bg-slate-900 px-4 py-2 text-sm text-white hover:bg-slate-700 transition-colors"
        >
          Kembali ke Overview
        </Link>
      </main>
    </div>
  );
}

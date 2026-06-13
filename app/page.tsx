import { Users, Wallet, UserSquare2, Building2, Target } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import StatCard from "@/components/StatCard";
import { getAllSheets, SHEET_LABELS, SHEET_DESCRIPTIONS, SheetName } from "@/lib/googleSheets";

const ICONS: Record<SheetName, React.ReactNode> = {
  PPDB_Master: <Users size={18} />,
  Keuangan_Master: <Wallet size={18} />,
  SDM_Master: <UserSquare2 size={18} />,
  Sarpras_Master: <Building2 size={18} />,
  Program_Strategis: <Target size={18} />,
};

export const revalidate = 300; // ISR: revalidate setiap 5 menit

export default async function HomePage() {
  const allData = await getAllSheets();

  const totalRows = Object.values(allData).reduce(
    (sum, sheet) => sum + sheet.rows.length,
    0
  );

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <main className="ml-60 flex-1 px-8 py-8">
        {/* Page header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Overview</h1>
          <p className="mt-1 text-sm text-slate-500">
            Ringkasan data dari seluruh sheet Google Spreadsheet
          </p>
        </div>

        {/* Total summary */}
        <div className="mb-6 rounded-xl border border-slate-200 bg-white px-6 py-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total seluruh data</p>
              <p className="mt-0.5 text-3xl font-bold text-slate-900 tabular-nums">
                {totalRows.toLocaleString("id-ID")}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-500">Jumlah sheet aktif</p>
              <p className="mt-0.5 text-3xl font-bold text-slate-900 tabular-nums">
                {Object.keys(allData).length}
              </p>
            </div>
          </div>
        </div>

        {/* Sheet cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {(Object.entries(allData) as [SheetName, typeof allData[SheetName]][]).map(
            ([sheetName, data]) => (
              <StatCard
                key={sheetName}
                title={SHEET_LABELS[sheetName]}
                description={SHEET_DESCRIPTIONS[sheetName]}
                count={data.rows.length}
                icon={ICONS[sheetName]}
                href={`/${sheetName}`}
              />
            )
          )}
        </div>
      </main>
    </div>
  );
}

import { notFound } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import DataTable from "@/components/DataTable";
import {
  getSheetData,
  SHEET_NAMES,
  SHEET_LABELS,
  SHEET_DESCRIPTIONS,
  SheetName,
} from "@/lib/googleSheets";

export const revalidate = 300; // ISR: revalidate setiap 5 menit

// Generate static params untuk semua sheet
export function generateStaticParams() {
  return SHEET_NAMES.map((sheet) => ({ sheet }));
}

interface SheetPageProps {
  params: { sheet: string };
}

export async function generateMetadata({ params }: SheetPageProps) {
  const sheetName = params.sheet as SheetName;
  if (!SHEET_NAMES.includes(sheetName)) return { title: "Not Found" };
  return {
    title: `${SHEET_LABELS[sheetName]} — Dashboard Sekolah`,
    description: SHEET_DESCRIPTIONS[sheetName],
  };
}

export default async function SheetPage({ params }: SheetPageProps) {
  const sheetName = params.sheet as SheetName;

  // Validasi nama sheet
  if (!SHEET_NAMES.includes(sheetName)) {
    notFound();
  }

  const data = await getSheetData(sheetName);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <main className="ml-60 flex-1 px-8 py-8">
        <DataTable
          headers={data.headers}
          rows={data.rows}
          title={SHEET_LABELS[sheetName]}
          description={SHEET_DESCRIPTIONS[sheetName]}
          lastFetched={data.lastFetched}
        />
      </main>
    </div>
  );
}

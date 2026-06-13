import { google } from "googleapis";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SheetData {
  headers: string[];
  rows: string[][];
  lastFetched: number;
}

export type SheetName =
  | "PPDB_Master"
  | "Keuangan_Master"
  | "SDM_Master"
  | "Sarpras_Master"
  | "Program_Strategis";

export const SHEET_NAMES: SheetName[] = [
  "PPDB_Master",
  "Keuangan_Master",
  "SDM_Master",
  "Sarpras_Master",
  "Program_Strategis",
];

export const SHEET_LABELS: Record<SheetName, string> = {
  PPDB_Master: "PPDB",
  Keuangan_Master: "Keuangan",
  SDM_Master: "SDM",
  Sarpras_Master: "Sarpras",
  Program_Strategis: "Program Strategis",
};

export const SHEET_DESCRIPTIONS: Record<SheetName, string> = {
  PPDB_Master: "Penerimaan Peserta Didik Baru",
  Keuangan_Master: "Data Keuangan Sekolah",
  SDM_Master: "Sumber Daya Manusia",
  Sarpras_Master: "Sarana dan Prasarana",
  Program_Strategis: "Program Strategis Sekolah",
};

// ─── In-memory Cache ──────────────────────────────────────────────────────────
// Cache TTL: 5 menit (300.000 ms)
const CACHE_TTL_MS = 5 * 60 * 1000;
const cache = new Map<SheetName, SheetData>();

// ─── Google Sheets Client ─────────────────────────────────────────────────────

function getSheetsClient() {
  return google.sheets({
    version: "v4",
    auth: process.env.GOOGLE_API_KEY,
  });
}

// ─── Fetch a single sheet ─────────────────────────────────────────────────────

async function fetchSheet(sheetName: SheetName): Promise<SheetData> {
  const cached = cache.get(sheetName);
  const now = Date.now();

  // Return cache jika masih valid
  if (cached && now - cached.lastFetched < CACHE_TTL_MS) {
    return cached;
  }

  const sheets = getSheetsClient();
  const spreadsheetId = process.env.SPREADSHEET_ID;

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: sheetName,
  });

  const rawValues = response.data.values ?? [];

  if (rawValues.length === 0) {
    const empty: SheetData = { headers: [], rows: [], lastFetched: now };
    cache.set(sheetName, empty);
    return empty;
  }

  // Baris pertama = header
  const headers = rawValues[0].map(String);
  const rows = rawValues.slice(1).map((row) => {
    // Isi kolom yang kosong agar panjang baris konsisten
    const normalized = Array(headers.length).fill("");
    row.forEach((cell, i) => {
      normalized[i] = String(cell ?? "");
    });
    return normalized;
  });

  const data: SheetData = { headers, rows, lastFetched: now };
  cache.set(sheetName, data);
  return data;
}

// ─── Public API ───────────────────────────────────────────────────────────────

export async function getSheetData(sheetName: SheetName): Promise<SheetData> {
  return fetchSheet(sheetName);
}

export async function getAllSheets(): Promise<Record<SheetName, SheetData>> {
  const results = await Promise.all(
    SHEET_NAMES.map((name) => fetchSheet(name).then((data) => ({ name, data })))
  );

  return Object.fromEntries(
    results.map(({ name, data }) => [name, data])
  ) as Record<SheetName, SheetData>;
}

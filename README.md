# Dashboard Sekolah

Dashboard publik minimalis untuk menampilkan data Google Sheets secara real-time. Dibangun dengan Next.js 14 (App Router), Tailwind CSS, dan googleapis.

## Fitur

- **5 Sheet**: PPDB, Keuangan, SDM, Sarpras, Program Strategis
- **Search & Sort**: Filter dan urutkan data di tiap tabel
- **Caching**: Data di-cache 5 menit di server (tidak melebihi kuota API)
- **ISR**: Halaman di-revalidate otomatis setiap 5 menit di Vercel
- **Tanpa login**: Publik, tidak perlu autentikasi

## Prasyarat

1. Google Sheets yang bersifat **publik** (Anyone with the link can view)
2. Google API Key yang diaktifkan untuk Google Sheets API

## Setup Lokal

```bash
# 1. Clone & install
npm install

# 2. Salin environment variables
cp .env.example .env.local

# 3. Isi .env.local
GOOGLE_API_KEY=your_api_key
SPREADSHEET_ID=your_spreadsheet_id

# 4. Jalankan
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Deploy ke Vercel

1. Push ke GitHub
2. Import project di [vercel.com](https://vercel.com)
3. Tambahkan Environment Variables:
   - `GOOGLE_API_KEY`
   - `SPREADSHEET_ID`
4. Deploy — selesai!

## Struktur Project

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Overview page
│   ├── loading.tsx         # Loading skeleton
│   ├── error.tsx           # Error boundary
│   ├── not-found.tsx       # 404 page
│   └── [sheet]/
│       └── page.tsx        # Dynamic sheet page
├── components/
│   ├── Sidebar.tsx         # Navigasi fixed kiri
│   ├── DataTable.tsx       # Tabel dengan search & sort
│   └── StatCard.tsx        # Card statistik overview
├── lib/
│   ├── googleSheets.ts     # Data fetching + caching
│   └── utils.ts            # Utility functions
├── .env.example
└── README.md
```

## Catatan API

- Spreadsheet harus **publik** (berbagi ke semua orang dengan link)
- Gunakan Google Sheets API v4 di Google Cloud Console
- Cache server-side 5 menit mencegah rate limit (quota: 300 req/menit)

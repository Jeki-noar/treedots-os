# TreeDots Operating System

Internal knowledge base untuk semua divisi TreeDots — SOP, Workflow, KPI, Forms, dan Training dalam satu tempat.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Auth**: NextAuth.js (Google OAuth + Magic Link Email)
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS
- **Editor**: Tiptap (rich text)

## Getting Started

### 1. Clone & Install

```bash
git clone <repo-url> treedots-os
cd treedots-os
npm install
```

### 2. Environment Variables

```bash
cp .env.example .env.local
# Isi semua value di .env.local
```

### 3. Setup Supabase

1. Buat project baru di [supabase.com](https://supabase.com)
2. Jalankan migration di SQL Editor Supabase:
   ```
   supabase/migrations/001_initial_schema.sql
   ```
3. (Opsional) Jalankan seed:
   ```
   supabase/seed.sql
   ```

### 4. Setup Google OAuth

1. Buka [Google Cloud Console](https://console.cloud.google.com)
2. Buat OAuth 2.0 Client ID
3. Authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
4. Isi `GOOGLE_CLIENT_ID` dan `GOOGLE_CLIENT_SECRET` di `.env.local`

### 5. Run Development

```bash
npm run dev
# Buka http://localhost:3000
```

## Project Structure

```
src/
├── app/
│   ├── (auth)/login/        # Login page
│   ├── (app)/               # Protected app pages
│   │   ├── dashboard/       # Home
│   │   ├── sales/fmcg/      # Sales FMCG (SOP, KPI, Workflow)
│   │   ├── supply-chain/    # Supply Chain
│   │   ├── operations/      # Operations
│   │   ├── finance/         # Finance
│   │   └── kpi-dictionary/  # Global KPI
│   └── api/                 # REST API routes
├── components/
│   ├── layout/              # Sidebar, Topbar
│   ├── dashboard/           # Dashboard widgets
│   └── ui/                  # Reusable UI components
├── lib/
│   ├── supabase/            # DB client & types
│   └── auth/                # NextAuth config
└── constants/
    └── navigation.ts        # Nav tree
```

## Divisi yang Di-support

| Kode | Divisi |
|------|--------|
| `sales_fmcg` | Sales FMCG |
| `sales_fresh` | Sales Fresh |
| `sales_principal` | Sales Principal |
| `sales_admin` | Sales Admin |
| `supply_chain` | Supply Chain |
| `operations_wh` | Operations - Warehouse |
| `operations_logistics` | Operations - Logistics |
| `finance_ap` | Finance - AP |
| `finance_ar` | Finance - AR |
| `finance_treasury` | Finance - Treasury |
| `finance_fpa` | Finance - FP&A |

## Deployment

Deploy ke Vercel:
```bash
vercel deploy
```
Tambahkan semua env variables di Vercel dashboard.

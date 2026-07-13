-- ══════════════════════════════════════════════
-- TreeDots OS — Initial Schema
-- ══════════════════════════════════════════════

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enums
CREATE TYPE division AS ENUM (
  'supply_chain', 'sales_fmcg', 'sales_fresh', 'sales_principal',
  'sales_admin', 'operations_wh', 'operations_logistics',
  'finance_ap', 'finance_ar', 'finance_treasury', 'finance_fpa', 'company'
);

CREATE TYPE doc_type AS ENUM (
  'sop', 'workflow', 'kpi', 'form', 'policy', 'handbook', 'training'
);

CREATE TYPE doc_status AS ENUM (
  'active', 'draft', 'archived', 'needs_review'
);

-- Users (managed by NextAuth adapter, extended here)
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT,
  email TEXT UNIQUE NOT NULL,
  email_verified TIMESTAMPTZ,
  image TEXT,
  division division,
  role TEXT DEFAULT 'member',  -- member | div_owner | admin
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Documents
CREATE TABLE IF NOT EXISTS documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  content TEXT DEFAULT '',
  division division NOT NULL,
  doc_type doc_type NOT NULL,
  status doc_status DEFAULT 'draft',
  version TEXT DEFAULT 'v1.0',
  doc_number TEXT,          -- e.g. SLS-SOP-001
  owner_id UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(division, slug)
);

-- KPI Definitions
CREATE TABLE IF NOT EXISTS kpi_definitions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  abbreviation TEXT,
  definition TEXT,
  formula TEXT,
  target TEXT,
  frequency TEXT,
  division division NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Bookmarks
CREATE TABLE IF NOT EXISTS bookmarks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  document_id UUID REFERENCES documents(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, document_id)
);

-- Announcements
CREATE TABLE IF NOT EXISTS announcements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  message TEXT NOT NULL,
  division division,         -- NULL = global
  created_by UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ
);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_documents_updated_at
  BEFORE UPDATE ON documents
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Indexes
CREATE INDEX idx_documents_division ON documents(division);
CREATE INDEX idx_documents_doc_type ON documents(doc_type);
CREATE INDEX idx_documents_status ON documents(status);
CREATE INDEX idx_documents_updated_at ON documents(updated_at DESC);
CREATE INDEX idx_kpi_division ON kpi_definitions(division);

-- Row Level Security
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;

-- RLS Policies: authenticated users can read active docs
CREATE POLICY "Read active documents" ON documents
  FOR SELECT USING (status = 'active');

CREATE POLICY "Manage own bookmarks" ON bookmarks
  FOR ALL USING (user_id = auth.uid());

CREATE POLICY "Read announcements" ON announcements
  FOR SELECT USING (expires_at IS NULL OR expires_at > NOW());

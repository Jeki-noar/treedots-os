'use client'

import { useState, useEffect, useRef, useCallback, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import {
  Search,
  FileText,
  BookOpen,
  BarChart2,
  ClipboardList,
  X,
  ArrowRight,
  Clock,
  Loader2,
  SlidersHorizontal,
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

// ── Types ────────────────────────────────────────────────────────────────────

type ContentType = 'sop' | 'document' | 'kpi' | 'form' | 'workflow'

interface SearchResult {
  id: string
  title: string
  excerpt: string
  type: ContentType
  division?: string
  url: string
  updated_at?: string
}

// ── Constants ─────────────────────────────────────────────────────────────────

const TYPE_META: Record<ContentType, { label: string; icon: React.ReactNode; color: string }> = {
  sop: {
    label: 'SOP',
    icon: <BookOpen className="w-4 h-4" />,
    color: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  document: {
    label: 'Document',
    icon: <FileText className="w-4 h-4" />,
    color: 'bg-purple-50 text-purple-700 border-purple-200',
  },
  kpi: {
    label: 'KPI',
    icon: <BarChart2 className="w-4 h-4" />,
    color: 'bg-green-50 text-green-700 border-green-200',
  },
  form: {
    label: 'Form',
    icon: <ClipboardList className="w-4 h-4" />,
    color: 'bg-orange-50 text-orange-700 border-orange-200',
  },
  workflow: {
    label: 'Workflow',
    icon: <ArrowRight className="w-4 h-4" />,
    color: 'bg-teal-50 text-teal-700 border-teal-200',
  },
}

const DIVISIONS = [
  'All',
  'Supply Chain',
  'Sales FMCG',
  'Sales Fresh',
  'Sales Principal',
  'Operations WH',
  'Operations Logistics',
  'Finance AP',
  'Finance AR',
  'Finance Treasury',
  'Finance FP&A',
]

const RECENT_KEY = 'treedots_os_recent_searches'
const MAX_RECENT = 5

// ── Helpers ───────────────────────────────────────────────────────────────────

function getRecentSearches(): string[] {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]')
  } catch {
    return []
  }
}

function saveRecentSearch(query: string) {
  const recent = getRecentSearches().filter((q) => q !== query)
  recent.unshift(query)
  localStorage.setItem(RECENT_KEY, JSON.stringify(recent.slice(0, MAX_RECENT)))
}

function removeRecentSearch(query: string) {
  const recent = getRecentSearches().filter((q) => q !== query)
  localStorage.setItem(RECENT_KEY, JSON.stringify(recent))
}

function highlight(text: string, query: string): string {
  if (!query.trim()) return text
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return text.replace(new RegExp(`(${escaped})`, 'gi'), '<mark class="bg-yellow-100 text-yellow-900 rounded px-0.5">$1</mark>')
}

function timeAgo(dateStr?: string): string {
  if (!dateStr) return ''
  const diff = Date.now() - new Date(dateStr).getTime()
  const days = Math.floor(diff / 86400000)
  if (days === 0) return 'Hari ini'
  if (days === 1) return 'Kemarin'
  if (days < 7) return `${days} hari lalu`
  if (days < 30) return `${Math.floor(days / 7)} minggu lalu`
  return `${Math.floor(days / 30)} bulan lalu`
}

// ── Mock search (replace with real Supabase full-text search) ─────────────────

async function performSearch(
  query: string,
  division: string,
  supabase: ReturnType<typeof createClient>
): Promise<SearchResult[]> {
  if (!query.trim()) return []

  const results: SearchResult[] = []
  const q = query.toLowerCase()

  // --- SOPs ---
  const { data: sops } = await supabase
    .from('sops')
    .select('id, title, content, division, updated_at, slug')
    .or(`title.ilike.%${query}%,content.ilike.%${query}%`)
    .limit(5)

  if (sops) {
    for (const sop of sops) {
      if (division !== 'All' && sop.division !== division) continue
      const excerpt = sop.content
        ? sop.content.replace(/<[^>]+>/g, '').slice(0, 120) + '…'
        : 'Tidak ada deskripsi.'
      results.push({
        id: `sop-${sop.id}`,
        title: sop.title,
        excerpt,
        type: 'sop',
        division: sop.division,
        url: `/sop/${sop.slug || sop.id}`,
        updated_at: sop.updated_at,
      })
    }
  }

  // --- KPIs ---
  const { data: kpis } = await supabase
    .from('kpi_dictionary')
    .select('id, name, definition, division, formula, updated_at')
    .or(`name.ilike.%${query}%,definition.ilike.%${query}%`)
    .limit(5)

  if (kpis) {
    for (const kpi of kpis) {
      if (division !== 'All' && kpi.division !== division) continue
      results.push({
        id: `kpi-${kpi.id}`,
        title: kpi.name,
        excerpt: kpi.definition || kpi.formula || 'Tidak ada definisi.',
        type: 'kpi',
        division: kpi.division,
        url: `/kpi?highlight=${kpi.id}`,
        updated_at: kpi.updated_at,
      })
    }
  }

  // --- Documents ---
  const { data: docs } = await supabase
    .from('documents')
    .select('id, title, content, division, updated_at, slug')
    .or(`title.ilike.%${query}%,content.ilike.%${query}%`)
    .limit(5)

  if (docs) {
    for (const doc of docs) {
      if (division !== 'All' && doc.division !== division) continue
      const excerpt = doc.content
        ? doc.content.replace(/<[^>]+>/g, '').slice(0, 120) + '…'
        : 'Tidak ada konten.'
      results.push({
        id: `doc-${doc.id}`,
        title: doc.title,
        excerpt,
        type: 'document',
        division: doc.division,
        url: `/documents/${doc.slug || doc.id}`,
        updated_at: doc.updated_at,
      })
    }
  }

  // --- Hardcoded forms (static) ---
  const forms = [
    { id: 'form-1', title: 'Akuisisi Customer (Register Outlet)', excerpt: 'Form pendaftaran outlet baru untuk akuisisi customer TreeDots.', url: '/forms' },
    { id: 'form-2', title: 'Issue Escalation (Return, Refund, Revisi)', excerpt: 'Form pengajuan kendala terkait retur, refund, dan revisi order.', url: '/forms' },
    { id: 'form-3', title: 'Mutation Form Request', excerpt: 'Form permintaan mutasi barang antar gudang atau cabang.', url: '/forms' },
  ]
  for (const form of forms) {
    if (form.title.toLowerCase().includes(q) || form.excerpt.toLowerCase().includes(q)) {
      if (division === 'All') {
        results.push({ ...form, type: 'form' })
      }
    }
  }

  // --- Hardcoded workflows ---
  const workflows = [
    { id: 'wf-1', title: 'Inbound Goods Workflow', excerpt: 'Alur penerimaan barang FMCG dan Fresh/Frozen di gudang.', url: '/operations/warehouse/workflow/inbound', division: 'Operations WH' },
  ]
  for (const wf of workflows) {
    if (wf.title.toLowerCase().includes(q) || wf.excerpt.toLowerCase().includes(q)) {
      if (division === 'All' || wf.division === division) {
        results.push({ ...wf, type: 'workflow' })
      }
    }
  }

  return results
}

// ── Result Card ───────────────────────────────────────────────────────────────

function ResultCard({ result, query }: { result: SearchResult; query: string }) {
  const meta = TYPE_META[result.type]
  return (
    <Link href={result.url} className="block group">
      <div className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 bg-white hover:border-gray-300 hover:shadow-sm transition-all duration-150">
        {/* icon */}
        <div className={`mt-0.5 flex-shrink-0 w-8 h-8 rounded-lg border flex items-center justify-center ${meta.color}`}>
          {meta.icon}
        </div>

        {/* content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5 flex-wrap">
            <span
              className="font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors"
              dangerouslySetInnerHTML={{ __html: highlight(result.title, query) }}
            />
            <span className={`text-xs font-medium px-1.5 py-0.5 rounded border ${meta.color}`}>
              {meta.label}
            </span>
            {result.division && (
              <span className="text-xs text-gray-400">{result.division}</span>
            )}
          </div>
          <p
            className="text-sm text-gray-500 line-clamp-2"
            dangerouslySetInnerHTML={{ __html: highlight(result.excerpt, query) }}
          />
        </div>

        {/* right */}
        <div className="flex-shrink-0 flex flex-col items-end gap-1">
          {result.updated_at && (
            <span className="text-xs text-gray-400">{timeAgo(result.updated_at)}</span>
          )}
          <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-emerald-500 transition-colors" />
        </div>
      </div>
    </Link>
  )
}

// ── Main component ────────────────────────────────────────────────────────────

function SearchPageInner() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get('q') || ''

  const supabase = createClient()
  const inputRef = useRef<HTMLInputElement>(null)

  const [query, setQuery] = useState(initialQuery)
  const [debouncedQuery, setDebouncedQuery] = useState(initialQuery)
  const [division, setDivision] = useState('All')
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(!!initialQuery)
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const [showFilters, setShowFilters] = useState(false)

  // load recent
  useEffect(() => {
    setRecentSearches(getRecentSearches())
  }, [])

  // debounce
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query), 350)
    return () => clearTimeout(t)
  }, [query])

  // search
  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults([])
      setSearched(false)
      return
    }
    let cancelled = false
    setLoading(true)
    setSearched(true)
    performSearch(debouncedQuery, division, supabase).then((r) => {
      if (!cancelled) {
        setResults(r)
        setLoading(false)
        saveRecentSearch(debouncedQuery)
        setRecentSearches(getRecentSearches())
        // update URL
        const params = new URLSearchParams({ q: debouncedQuery })
        router.replace(`/search?${params.toString()}`, { scroll: false })
      }
    })
    return () => { cancelled = true }
  }, [debouncedQuery, division])

  // focus on mount
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleClear = () => {
    setQuery('')
    setResults([])
    setSearched(false)
    router.replace('/search', { scroll: false })
    inputRef.current?.focus()
  }

  const handleRecentClick = (q: string) => {
    setQuery(q)
  }

  const handleRemoveRecent = (e: React.MouseEvent, q: string) => {
    e.stopPropagation()
    removeRecentSearch(q)
    setRecentSearches(getRecentSearches())
  }

  // Group results by type
  const grouped = results.reduce<Record<string, SearchResult[]>>((acc, r) => {
    acc[r.type] = acc[r.type] || []
    acc[r.type].push(r)
    return acc
  }, {})

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Search Header ── */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-20 shadow-sm">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            {/* input */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari SOP, KPI, dokumen, workflow…"
                className="w-full pl-10 pr-10 py-2.5 text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white"
              />
              {query && (
                <button
                  onClick={handleClear}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* filter toggle */}
            <button
              onClick={() => setShowFilters((v) => !v)}
              className={`flex items-center gap-1.5 px-3 py-2.5 text-sm rounded-lg border transition-colors ${
                showFilters || division !== 'All'
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                  : 'border-gray-300 text-gray-600 hover:border-gray-400'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline">Filter</span>
            </button>
          </div>

          {/* filters panel */}
          {showFilters && (
            <div className="mt-3 flex flex-wrap gap-2">
              {DIVISIONS.map((div) => (
                <button
                  key={div}
                  onClick={() => setDivision(div)}
                  className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                    division === div
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-white text-gray-600 border-gray-300 hover:border-emerald-400'
                  }`}
                >
                  {div}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Body ── */}
      <div className="max-w-3xl mx-auto px-4 py-6">

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center py-16 gap-2 text-gray-400">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span className="text-sm">Mencari…</span>
          </div>
        )}

        {/* Results */}
        {!loading && searched && (
          <>
            {results.length === 0 ? (
              <div className="text-center py-16">
                <Search className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500 font-medium">Tidak ada hasil untuk &ldquo;{debouncedQuery}&rdquo;</p>
                <p className="text-sm text-gray-400 mt-1">Coba kata kunci lain atau perluas filter divisi.</p>
              </div>
            ) : (
              <div>
                <p className="text-xs text-gray-400 mb-4">
                  {results.length} hasil untuk &ldquo;{debouncedQuery}&rdquo;
                  {division !== 'All' && ` · ${division}`}
                </p>

                <div className="space-y-6">
                  {(Object.keys(grouped) as ContentType[]).map((type) => (
                    <div key={type}>
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full border ${TYPE_META[type].color}`}>
                          {TYPE_META[type].icon}
                          {TYPE_META[type].label}
                        </span>
                        <span className="text-xs text-gray-400">{grouped[type].length} item</span>
                      </div>
                      <div className="space-y-2">
                        {grouped[type].map((r) => (
                          <ResultCard key={r.id} result={r} query={debouncedQuery} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* Empty state — no query */}
        {!loading && !searched && (
          <div>
            {recentSearches.length > 0 && (
              <div className="mb-8">
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                  Pencarian Terakhir
                </h3>
                <div className="space-y-1">
                  {recentSearches.map((q) => (
                    <div
                      key={q}
                      onClick={() => handleRecentClick(q)}
                      className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-gray-100 cursor-pointer group"
                    >
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        {q}
                      </div>
                      <button
                        onClick={(e) => handleRemoveRecent(e, q)}
                        className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-gray-600 transition-opacity"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quick links */}
            <div>
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                Jelajahi
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { label: 'Semua SOP', icon: <BookOpen className="w-4 h-4" />, url: '/sop', color: 'text-blue-600' },
                  { label: 'KPI Dictionary', icon: <BarChart2 className="w-4 h-4" />, url: '/kpi', color: 'text-green-600' },
                  { label: 'Forms & Templates', icon: <ClipboardList className="w-4 h-4" />, url: '/forms', color: 'text-orange-600' },
                  { label: 'Dokumen', icon: <FileText className="w-4 h-4" />, url: '/documents', color: 'text-purple-600' },
                  { label: 'Workflow', icon: <ArrowRight className="w-4 h-4" />, url: '/operations/warehouse/workflow/inbound', color: 'text-teal-600' },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={item.url}
                    className="flex items-center gap-2 p-3 rounded-xl border border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm transition-all text-sm font-medium text-gray-700"
                  >
                    <span className={item.color}>{item.icon}</span>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// Wrap in Suspense for useSearchParams
export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen gap-2 text-gray-400">
        <Loader2 className="w-5 h-5 animate-spin" />
        <span className="text-sm">Loading…</span>
      </div>
    }>
      <SearchPageInner />
    </Suspense>
  )
}
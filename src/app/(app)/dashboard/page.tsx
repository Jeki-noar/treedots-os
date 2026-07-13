import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/options'
import { createClient } from '@/lib/supabase/server'
import { QuickAccessCard } from '@/components/dashboard/QuickAccessCard'
import { RecentDocs } from '@/components/dashboard/RecentDocs'
import { Announcements } from '@/components/dashboard/Announcements'

const divisions = [
  { label: 'Supply Chain', href: '/supply-chain', color: 'bg-emerald-50', iconColor: 'text-emerald-600', icon: '🚛', count: '—' },
  { label: 'Sales', href: '/sales', color: 'bg-blue-50', iconColor: 'text-blue-600', icon: '📊', count: '—' },
  { label: 'Operations', href: '/operations', color: 'bg-amber-50', iconColor: 'text-amber-600', icon: '🏭', count: '—' },
  { label: 'Finance', href: '/finance', color: 'bg-rose-50', iconColor: 'text-rose-600', icon: '💰', count: '—' },
  { label: 'HR', href: '/HR', color: 'bg-cyan-50', iconColor: 'text-cyan-600', icon: '👥', count: '—' },
  { label: 'KPI Dictionary', href: '/kpi-dictionary', color: 'bg-purple-50', iconColor: 'text-purple-600', icon: '🎯', count: '—' },
  { label: 'Training Center', href: '/training', color: 'bg-indigo-50', iconColor: 'text-indigo-600', icon: '🎓', count: '—' },
]

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  const supabase = createClient()

  const [{ data: recentDocs }, { data: announcements }] = await Promise.all([
    supabase
      .from('documents')
      .select('id, title, slug, division, doc_type, status, updated_at')
      .eq('status', 'active')
      .order('updated_at', { ascending: false })
      .limit(5),
    supabase
      .from('announcements')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(3),
  ])

  const firstName = session?.user?.name?.split(' ')[0] ?? 'there'

  return (
    <div className="page-container">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Good morning, {firstName} 👋</h1>
        <p className="text-sm text-gray-500 mt-0.5">Welcome to TreeDots Operating System</p>
      </div>

      {announcements && announcements.length > 0 && (
        <Announcements items={announcements} />
      )}

      <div className="mb-6">
        <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Quick Access</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {divisions.map(d => <QuickAccessCard key={d.href} {...d} />)}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <RecentDocs docs={recentDocs ?? []} />
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">📌 My Bookmarks</h3>
          <p className="text-sm text-gray-400 text-center py-6">Belum ada bookmark. Buka dokumen dan klik ikon bookmark untuk menyimpannya.</p>
        </div>
      </div>
    </div>
  )
}

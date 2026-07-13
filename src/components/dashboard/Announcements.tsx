import { Megaphone } from 'lucide-react'
import { timeAgo } from '@/lib/utils'

interface Announcement { id: string; message: string; created_at: string }

export function Announcements({ items }: { items: Announcement[] }) {
  return (
    <div className="mb-6 space-y-2">
      {items.map(a => (
        <div key={a.id} className="flex items-center gap-3 bg-emerald-50 border border-emerald-100 rounded-lg px-4 py-2.5">
          <Megaphone size={14} className="text-emerald-600 shrink-0" />
          <span className="text-sm text-emerald-800 flex-1">{a.message}</span>
          <span className="text-xs text-emerald-500">{timeAgo(a.created_at)}</span>
        </div>
      ))}
    </div>
  )
}

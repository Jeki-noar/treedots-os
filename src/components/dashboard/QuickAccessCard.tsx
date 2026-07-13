import Link from 'next/link'
import { cn } from '@/lib/utils'

interface Props {
  label: string; href: string; color: string
  iconColor: string; icon: string; count: string
}

export function QuickAccessCard({ label, href, color, icon, count }: Props) {
  return (
    <Link href={href} className={cn('rounded-xl p-4 flex flex-col gap-2 border border-transparent hover:border-gray-200 hover:shadow-sm transition-all', color)}>
      <span className="text-2xl">{icon}</span>
      <div>
        <div className="text-sm font-medium text-gray-800">{label}</div>
        {count !== '—' && <div className="text-xs text-gray-400">{count} docs</div>}
      </div>
    </Link>
  )
}

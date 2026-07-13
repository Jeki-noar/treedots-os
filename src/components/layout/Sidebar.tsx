'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Home, Building2, Network, FileText, BookOpen,
  LayoutGrid, Truck, ClipboardList, GitBranch, Target, FileInput,
  BarChart2, ShoppingCart, Leaf, Handshake, ClipboardCheck,
  Warehouse, Package, Route, DollarSign, ArrowUpCircle,
  ArrowDownCircle, Landmark, TrendingUp, Users,
  BookMarked, GitMerge, FolderOpen, GraduationCap,
  ChevronDown,
} from 'lucide-react'
import { NavItem, navigation } from '@/constants/navigation'
import { cn } from '@/lib/utils'

const iconMap: Record<string, React.ElementType> = {
  Home, Building2, Network, FileText, BookOpen,
  LayoutGrid, Truck, ClipboardList, GitBranch, Target, FileInput,
  BarChart2, ShoppingCart, Leaf, Handshake, ClipboardCheck,
  Warehouse, Package, Route, DollarSign, ArrowUpCircle,
  ArrowDownCircle, Landmark, TrendingUp, Users,
  BookMarked, GitMerge, FolderOpen, GraduationCap,
}

function NavIcon({ name, className }: { name: string; className?: string }) {
  const Icon = iconMap[name]
  if (!Icon) return null
  return <Icon className={cn('shrink-0', className)} size={16} />
}

type NavNodeProps = {
  item: NavItem
  depth?: number
}

function NavNode({ item, depth = 0 }: NavNodeProps) {
  const pathname = usePathname()
  const hasChildren = !!item.children?.length
  const isActive = pathname === item.href

  const isAncestorActive = (navItem: NavItem): boolean => {
    if (pathname === navItem.href) return true
    return navItem.children?.some(isAncestorActive) ?? false
  }

  const [open, setOpen] = useState(() => hasChildren && isAncestorActive(item))

  const paddingLeft = depth === 0 ? 'pl-3' : depth === 1 ? 'pl-6' : depth === 2 ? 'pl-9' : 'pl-12'

  if (!hasChildren) {
    return (
      <Link
        href={item.href}
        className={cn(
          'flex items-center gap-2 rounded-md py-1.5 pr-3 text-sm transition-colors',
          paddingLeft,
          isActive
            ? 'bg-primary/10 text-primary font-medium'
            : 'text-muted-foreground hover:bg-muted hover:text-foreground',
        )}
      >
        <NavIcon name={item.icon} />
        <span>{item.label}</span>
      </Link>
    )
  }

  return (
    <div>
      <button
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'flex w-full items-center gap-2 rounded-md py-1.5 pr-3 text-sm transition-colors',
          paddingLeft,
          isAncestorActive(item)
            ? 'text-foreground font-medium'
            : 'text-muted-foreground hover:bg-muted hover:text-foreground',
        )}
      >
        <NavIcon name={item.icon} />
        <span className="flex-1 text-left">{item.label}</span>
        <ChevronDown
          size={14}
          className={cn(
            'shrink-0 transition-transform duration-200',
            open ? 'rotate-180' : 'rotate-0',
          )}
        />
      </button>

      {open && (
        <div className="mt-0.5 space-y-0.5">
          {item.children!.map((child) => (
            <NavNode key={child.href} item={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  )
}

export function Sidebar() {
  return (
    <aside className="w-60 bg-gray-100 border-r border-gray-200 flex flex-col shrink-0 h-full overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <div className="font-bold text-navy-700 text-sm">TreeDots</div>
        <div className="text-xs text-gray-400">Operating System</div>
      </div>
      <nav className="flex-1 overflow-y-auto py-2 px-2">
{navigation.map(item => (
  <NavNode key={item.href} item={item} />
))}
      </nav>
    </aside>
  )
}
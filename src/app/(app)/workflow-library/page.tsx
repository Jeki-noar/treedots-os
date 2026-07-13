import Link from 'next/link'
import { GitBranch, Truck, BarChart2, Warehouse, DollarSign, Users } from 'lucide-react'

const workflows = [
  {
    department: 'Supply Chain',
    icon: Truck,
    color: 'bg-emerald-50 border-emerald-200',
    iconColor: 'text-emerald-600',
    items: [
      {
        title: 'Inbound PO (Purchase Order)',
        description: 'Alur proses penerimaan Purchase Order dari supplier — mulai dari PO Creation, Incoming PO, hingga Hard Copy Handover.',
        href: '/workflow-library/supply-chain-inbound-po',
        tags: ['FMCG', 'Fresh/Frozen', 'Regular', 'Dropship'],
        updatedAt: 'Jun 2025',
      },
    ],
  },
  {
    department: 'Sales And Administration',
    icon: BarChart2,
    color: 'bg-blue-50 border-blue-200',
    iconColor: 'text-blue-600',
    items: [],
  },
  {
    department: 'Operations',
    icon: Warehouse,
    color: 'bg-amber-50 border-amber-200',
    iconColor: 'text-amber-600',
    items: [],
  },
  {
    department: 'Finance',
    icon: DollarSign,
    color: 'bg-rose-50 border-rose-200',
    iconColor: 'text-rose-600',
    items: [],
  },
  {
    department: 'HR',
    icon: Users,
    color: 'bg-purple-50 border-purple-200',
    iconColor: 'text-purple-600',
    items: [],
  },
]

export default function WorkflowLibraryPage() {
  return (
    <div className="page-container">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-brand-600 text-sm font-medium mb-1">
          <GitBranch size={15} />
          <span>Workflow Library</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Workflow Library</h1>
        <p className="text-sm text-gray-500 mt-1">
          Dokumentasi visual alur kerja antar divisi — dari proses penerimaan barang hingga pelaporan.
        </p>
      </div>

      <div className="space-y-8">
        {workflows.map((dept) => {
          const Icon = dept.icon
          return (
            <div key={dept.department}>
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-6 h-6 rounded flex items-center justify-center ${dept.color} border`}>
                  <Icon size={13} className={dept.iconColor} />
                </div>
                <h2 className="text-sm font-semibold text-gray-700">{dept.department}</h2>
              </div>

              {dept.items.length === 0 ? (
                <div className="border border-dashed border-gray-200 rounded-xl px-5 py-6 text-center">
                  <p className="text-sm text-gray-400">Belum ada workflow untuk departemen ini.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                  {dept.items.map((wf) => (
                    <Link
                      key={wf.href}
                      href={wf.href}
                      className="group block bg-white border border-gray-200 rounded-xl p-4 hover:border-brand-400 hover:shadow-sm transition-all"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="text-sm font-semibold text-gray-900 group-hover:text-brand-700 transition-colors">
                          {wf.title}
                        </h3>
                        <GitBranch size={14} className="text-gray-300 group-hover:text-brand-500 shrink-0 mt-0.5 transition-colors" />
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed mb-3">{wf.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-1">
                          {wf.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] font-medium bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="text-[10px] text-gray-400 shrink-0">{wf.updatedAt}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
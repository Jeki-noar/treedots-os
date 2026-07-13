import Link from 'next/link'
import { timeAgo } from '@/lib/utils'

const DOC_TYPE_LABEL: Record<string, string> = {
  sop: 'SOP', workflow: 'Workflow', kpi: 'KPI',
  form: 'Form', policy: 'Policy', handbook: 'Handbook', training: 'Training',
}

interface Doc {
  id: string; title: string; slug: string
  division: string; doc_type: string; status: string; updated_at: string
}

export function RecentDocs({ docs }: { docs: Doc[] }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">🕐 Recently Updated</h3>
      {docs.length === 0 ? (
        <p className="text-sm text-gray-400 text-center py-6">Belum ada dokumen.</p>
      ) : (
        <div className="space-y-1">
          {docs.map(doc => (
            <Link key={doc.id} href={`/${doc.division.replace('_', '-')}/${doc.doc_type}/${doc.slug}`}
              className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-gray-50 group">
              <span className="text-xs bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded font-medium shrink-0">
                {DOC_TYPE_LABEL[doc.doc_type] ?? doc.doc_type.toUpperCase()}
              </span>
              <span className="text-sm text-gray-700 truncate group-hover:text-gray-900 flex-1">{doc.title}</span>
              <span className="text-xs text-gray-400 shrink-0">{timeAgo(doc.updated_at)}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

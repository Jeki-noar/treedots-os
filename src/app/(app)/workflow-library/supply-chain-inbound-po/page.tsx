import Link from 'next/link'
import { ChevronRight, GitBranch } from 'lucide-react'
import { InboundPOFlowchart } from '@/components/workflow/InboundPOFlowchart'

export default function SupplyChainInboundPOPage() {
  return (
    <div className="page-container">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-gray-400 mb-6">
        <Link href="/workflow-library" className="hover:text-gray-600 transition-colors">
          Workflow Library
        </Link>
        <ChevronRight size={12} />
        <Link href="/workflow-library" className="hover:text-gray-600 transition-colors">
          Supply Chain
        </Link>
        <ChevronRight size={12} />
        <span className="text-gray-600 font-medium">Inbound PO</span>
      </nav>

      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-brand-600 text-xs font-medium mb-1">
            <GitBranch size={13} />
            <span>Supply Chain · Workflow</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Inbound PO (Purchase Order)</h1>
          <p className="text-sm text-gray-500 mt-1 max-w-2xl">
            Alur proses penerimaan Purchase Order dari supplier — mencakup PO Creation, verifikasi quantity,
            quality check untuk Fresh/Frozen, penanganan damage, hingga Hard Copy Handover ke EOD.
          </p>
        </div>
        <div className="shrink-0 flex gap-2">
          <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-full font-medium">
            FMCG
          </span>
          <span className="text-xs bg-cyan-50 text-cyan-700 border border-cyan-200 px-2.5 py-1 rounded-full font-medium">
            Fresh/Frozen
          </span>
        </div>
      </div>

      {/* Metadata row */}
      <div className="flex items-center gap-6 text-xs text-gray-400 mb-8 pb-6 border-b border-gray-100">
        <div>
          <span className="font-medium text-gray-500">Owner</span>
          <span className="ml-2">Supply Chain Team</span>
        </div>
        <div>
          <span className="font-medium text-gray-500">Last Updated</span>
          <span className="ml-2">Jun 2025</span>
        </div>
        <div>
          <span className="font-medium text-gray-500">Status</span>
          <span className="ml-2 text-emerald-600 font-medium">Active</span>
        </div>
      </div>

      {/* Flowchart */}
      <InboundPOFlowchart />

      {/* Notes section */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <h3 className="text-sm font-semibold text-amber-800 mb-2">📋 Dokumen Hardcopy Handover</h3>
          <ol className="text-xs text-amber-700 space-y-1 list-decimal list-inside">
            <li>Document PO (dari SCM)</li>
            <li>Surat jalan dari supplier</li>
            <li>Faktur / invoice dari supplier</li>
            <li>BA (Berita Acara) — untuk barang damage</li>
            <li>Inbound form (Penerimaan barang)</li>
          </ol>
          <p className="text-xs text-amber-600 mt-2 font-medium">Yang akan di-handover: EOD</p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <h3 className="text-sm font-semibold text-blue-800 mb-2">ℹ️ Status PO Creation</h3>
          <ul className="text-xs text-blue-700 space-y-2">
            <li>
              <span className="font-semibold">Draft</span> — PO bisa di-create tapi belum di-submitted.
            </li>
            <li>
              <span className="font-semibold">Submit</span> — PO bisa di-create, unable to edit. Bisa di-receive di next step.
            </li>
            <li>
              <span className="font-semibold">Deleted</span> — PO di-deleted karena deviated cause force. Efek pada cancelling aggrement dari supplier.
            </li>
          </ul>
        </div>

        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
          <h3 className="text-sm font-semibold text-emerald-800 mb-2">🥶 Fresh/Frozen — Catatan Khusus</h3>
          <p className="text-xs text-emerald-700">
            Inbound Fresh <span className="font-semibold">wajib</span> menggunakan thermo apabila tidak menggunakan.
            Konfirmasi dahulu ke team ISCM sebelum menerima barang.
          </p>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
          <h3 className="text-sm font-semibold text-purple-800 mb-2">✅ Quality Check — FRESH/FROZEN</h3>
          <p className="text-xs text-purple-700">
            Quality check pada Fresh/Frozen goods <span className="font-semibold">wajib</span> meliputi:
            weight dan confirmation sebelum diterima ke sistem.
          </p>
        </div>
      </div>
    </div>
  )
}
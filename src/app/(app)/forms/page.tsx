import { ExternalLink, FileText, AlertCircle, ArrowLeftRight } from 'lucide-react'

const forms = [
  {
    id: 1,
    title: 'Akuisisi Customer (Register Outlet)',
    description: 'Form pendaftaran outlet baru / akuisisi customer baru TreeDots. Digunakan oleh salesperson saat melakukan New Outlet Opening (NOO).',
    url: 'https://bit.ly/FormAkuisisCostumerTGI',
    icon: FileText,
    color: 'bg-emerald-50 border-emerald-200',
    iconColor: 'text-emerald-600',
    iconBg: 'bg-emerald-100',
    tag: 'Sales',
    tagColor: 'bg-emerald-100 text-emerald-700',
    division: 'Sales FMCG / Fresh / Principal',
  },
  {
    id: 2,
    title: 'Issue Escalation (Return, Refund, Revisi)',
    description: 'Form pengajuan kendala untuk proses return barang, refund, atau revisi detail order dan perubahan data customer. Digunakan saat ada masalah transaksi dengan outlet.',
    url: 'https://bit.ly/Pengajuankendala',
    icon: AlertCircle,
    color: 'bg-amber-50 border-amber-200',
    iconColor: 'text-amber-600',
    iconBg: 'bg-amber-100',
    tag: 'All Deptartments',
    tagColor: 'bg-amber-100 text-amber-700',
    division: 'Sales / Operations / Finance',
  },
  {
    id: 3,
    title: 'Mutation Form Request',
    description: 'Form permintaan mutasi — digunakan untuk pengajuan perpindahan stok, aset, atau data antar divisi / gudang.',
    url: 'https://bit.ly/Mutationform',
    icon: ArrowLeftRight,
    color: 'bg-blue-50 border-blue-200',
    iconColor: 'text-blue-600',
    iconBg: 'bg-blue-100',
    tag: 'Supply Chain & Operations',
    tagColor: 'bg-blue-100 text-blue-700',
    division: 'Supply Chain / Operations',
  },
  {
    id: 4,
    title: 'Cash Advance Request',
    description: 'Form permintaan uang muka untuk keperluan operasional, pembelian, atau kebutuhan mendesak lainnya. Digunakan oleh tim yang membutuhkan dana cepat untuk aktivitas bisnis.',
    url: 'https://bit.ly/Mutationform',
    icon: ArrowLeftRight,
    color: 'bg-red-50 border-red-200',
    iconColor: 'text-red-600',
    iconBg: 'bg-red-100',
    tag: 'Finance',
    tagColor: 'bg-red-100 text-red-700',
    division: 'All Divisions Who Need Cash Advance',
  },  
]

export default function FormsPage() {
  return (
    <div className="page-container">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-xl font-semibold text-gray-900">Forms & Templates</h1>
        <p className="text-sm text-gray-500 mt-1">
          Kumpulan form aktif yang digunakan lintas divisi. Klik tombol "Buka Form" untuk mengisi langsung.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {forms.map((form) => {
          const Icon = form.icon
          return (
            <div
              key={form.id}
              className={`rounded-xl border p-5 flex flex-col gap-4 ${form.color}`}
            >
              {/* Icon + Tag */}
              <div className="flex items-start justify-between">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${form.iconBg}`}>
                  <Icon size={20} className={form.iconColor} />
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${form.tagColor}`}>
                  {form.tag}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h2 className="text-sm font-semibold text-gray-900 mb-1.5">{form.title}</h2>
                <p className="text-xs text-gray-500 leading-relaxed">{form.description}</p>
              </div>

              {/* Division */}
              <div className="text-xs text-gray-400">
                <span className="font-medium text-gray-500">Digunakan oleh:</span> {form.division}
              </div>

              {/* CTA */}
              <a
                href={form.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2 px-4 rounded-lg bg-white border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm"
              >
                <ExternalLink size={14} />
                Buka Form
              </a>
            </div>
          )
        })}
      </div>

      {/* Info box */}
      <div className="mt-8 bg-gray-50 border border-gray-200 rounded-xl p-4 flex gap-3">
        <div className="text-gray-400 mt-0.5">
          <FileText size={16} />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-700">Mau tambah form baru?</p>
          <p className="text-xs text-gray-400 mt-0.5">
            Hubungi admin TreeDots OS untuk menambahkan form baru ke halaman ini.
          </p>
        </div>
      </div>
    </div>
  )
}
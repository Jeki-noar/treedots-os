export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-700 to-brand-700 flex items-center justify-center p-4">
      {children}
    </div>
  )
}

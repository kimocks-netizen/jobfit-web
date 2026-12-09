import { Navbar } from './Navbar'
import { Footer } from './Footer'

interface PublicLayoutProps {
  children: React.ReactNode
}

export function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <div className="min-h-screen bg-white font-sans text-ink dark:bg-slate-900 dark:text-slate-100">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  )
}

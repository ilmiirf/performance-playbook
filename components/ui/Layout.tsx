import Link from 'next/link';
import { Home, ArrowLeft } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
  description?: string;
  backLink?: string;
}

export default function Layout({ children, title, description, backLink = '/' }: LayoutProps) {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans selection:bg-rose-500/30">
      <nav className="border-b border-neutral-800 bg-neutral-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href={backLink}
              className="p-2 hover:bg-neutral-800 rounded-full transition-colors text-neutral-400 hover:text-white"
            >
              {backLink === '/' ? <Home size={20} /> : <ArrowLeft size={20} />}
            </Link>
            <h1 className="text-xl font-bold bg-gradient-to-r from-rose-400 to-orange-400 bg-clip-text text-transparent">
              Performance Playbook
            </h1>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-12">
          <h2 className="text-4xl font-extrabold tracking-tight mb-4">{title}</h2>
          {description && (
            <p className="text-xl text-neutral-400 max-w-3xl">{description}</p>
          )}
        </header>

        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          {children}
        </div>
      </main>

      {/* <footer className="border-t border-neutral-800 mt-24 py-12 bg-neutral-900/30">
        <div className="max-w-7xl mx-auto px-4 text-center text-neutral-500 text-sm">
          High-Performance Development Playbook Demo
        </div>
      </footer> */}
    </div>
  );
}

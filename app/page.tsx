import Link from "next/link";
import { Card } from "@/components/ui/Card";
import {
  ImageIcon,
  Video,
  Layers,
  RefreshCw,
  Database,
  List,
  ArrowRight
} from "lucide-react";

const demos = [
  {
    title: "Image Optimization",
    description: "Compare standard img tags vs next/image with compression & blur.",
    icon: ImageIcon,
    href: "/images",
  },
  {
    title: "Video Optimization",
    description: "Heavy autoplaying videos vs lazy-loaded click-to-play players.",
    icon: Video,
    href: "/video",
  },
  {
    title: "Viewport Lazy Loading",
    description: "Deferring heavy components until they enter the viewport.",
    icon: Layers,
    href: "/viewport-loading",
  },
  {
    title: "Re-render Optimization",
    description: "Preventing wasted renders with memo, useMemo, and useCallback.",
    icon: RefreshCw,
    href: "/re-render",
    withChildren: true,
  },
  {
    title: "Caching & Data Fetching",
    description: "Instant navigation with TanStack Query vs simulated slow network.",
    icon: Database,
    href: "/caching",
  },
  {
    title: "Windowing (Long Lists)",
    description: "Virtualizing 10,000 items to keep the DOM lightweight.",
    icon: List,
    href: "/windowing",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans selection:bg-rose-500/30">

      {/* Hero Section */}
      <div className="relative isolate overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl mb-6 bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500 bg-clip-text text-transparent animate-in zoom-in-95 duration-1000">
            High-Performance Playbook
          </h1>
          <p className="mt-6 text-lg leading-8 text-neutral-400 max-w-2xl mx-auto">
            A practical demonstration of web performance best practices. <br />
            Compare <strong>Unoptimized</strong> vs <strong>Optimized</strong> implementations side-by-side.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <div className="px-4 py-2 rounded-full border border-neutral-800 bg-neutral-900/50 text-sm text-neutral-500 font-mono">
              Built with Next.js 15
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Demos */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {demos.map((demo, idx) => (
            <div key={idx} className="group relative">
              <Card gradient className="h-full flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300">
                <div>
                  <div className="w-12 h-12 rounded-lg bg-neutral-800 flex items-center justify-center mb-6 text-rose-400 group-hover:text-rose-300 group-hover:bg-neutral-700 transition-colors">
                    <demo.icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-neutral-200 mb-3 group-hover:text-white transition-colors">
                    {demo.title}
                  </h3>
                  <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                    {demo.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-auto relative z-20">
                  {demo.withChildren ? (
                    <Link href={`${demo.href}`} className="w-full">
                      <button className="w-full py-2 px-3 rounded-md bg-neutral-800 hover:bg-rose-900/40 hover:text-rose-200 text-neutral-400 text-xs font-medium transition-colors border border-transparent hover:border-rose-500/30">
                        Start
                      </button>
                    </Link>
                  ) : (
                    <>
                      <Link href={`${demo.href}/unoptimized`} className="w-full">
                        <button className="w-full py-2 px-3 rounded-md bg-neutral-800 hover:bg-rose-900/40 hover:text-rose-200 text-neutral-400 text-xs font-medium transition-colors border border-transparent hover:border-rose-500/30">
                          Unoptimized
                        </button>
                      </Link>
                      <Link href={`${demo.href}/optimized`} className="w-full">
                        <button className="w-full py-2 px-3 rounded-md bg-neutral-800 hover:bg-emerald-900/40 hover:text-emerald-200 text-neutral-400 text-xs font-medium transition-colors border border-transparent hover:border-emerald-500/30 flex items-center justify-center gap-1">
                          Optimized <ArrowRight size={10} />
                        </button>
                      </Link>
                    </>
                  )}
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>

      <footer className="border-t border-neutral-900 bg-neutral-950 py-12">
        <div className="text-center text-neutral-600 text-sm">
          Performance Demo Project
        </div>
      </footer>
    </div>
  );
}

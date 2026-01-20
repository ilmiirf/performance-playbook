"use client";

import { useRef, useEffect, useState } from "react";
import Layout from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import dynamic from "next/dynamic";
import { PerformanceMonitor } from "@/components/PerformanceMonitor";
import { Loader2 } from "lucide-react";

// Dynamic import with SSR false + loading state
const HeavyComponent = dynamic(() => import('@/components/HeavyComponent'), {
    loading: () => (
        <div className="h-64 flex items-center justify-center bg-indigo-900/10 border border-indigo-500/20 rounded-xl animate-pulse">
            <div className="flex items-center gap-2 text-indigo-400">
                <Loader2 className="animate-spin" />
                <span>Loading Component...</span>
            </div>
        </div>
    ),
    ssr: false
});

// A wrapper that only renders children when they enter viewport
function LazyWrapper({ children }: { children: React.ReactNode }) {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.disconnect();
            }
        }, { rootMargin: "100px" });

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return <div ref={ref} className="min-h-[200px]">{isVisible ? children : null}</div>;
}

export default function OptimizedViewport() {
    return (
        <Layout
            title="Viewport Loading: Optimized"
            description="These heavy components are lazy-loaded. They fetch and render ONLY when you scroll near them, keeping the initial page load fast."
            backLink="/"
        >
            <PerformanceMonitor metricLabel="Blocking Time" metricValue="Minimal" />

            <div className="mb-8 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-200">
                <p className="font-semibold">✅ Optimizations Applied:</p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm opacity-90">
                    <li>Components loaded via `dynamic()` imports</li>
                    <li>Wrapped in IntersectionObserver to only trigger load when in viewport</li>
                    <li>Initial load remains buttery smooth</li>
                </ul>
            </div>

            <div className="flex justify-end mb-8">
                <Link href="/viewport-loading/unoptimized">
                    <Button variant="secondary">← Back to Unoptimized</Button>
                </Link>
            </div>

            <div className="space-y-8">
                <div className="h-[50vh] flex items-center justify-center bg-neutral-900/50 rounded-xl border border-dashed border-neutral-700">
                    <p className="text-neutral-500">Scroll down to trigger loads...</p>
                </div>

                {/* 5 Heavy components lazy loaded */}
                {Array.from({ length: 5 }).map((_, i) => (
                    <LazyWrapper key={i}>
                        <HeavyComponent />
                    </LazyWrapper>
                ))}
            </div>
        </Layout>
    );
}

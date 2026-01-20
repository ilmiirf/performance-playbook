"use client";

import Layout from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import HeavyComponent from "@/components/HeavyComponent"; // Standard import
import { PerformanceMonitor } from "@/components/PerformanceMonitor";

export default function UnoptimizedViewport() {
    return (
        <Layout
            title="Viewport Loading: Unoptimized"
            description="This page loads 5 heavy components immediately, even though they are below the fold. You might feel the page stutter significantly on load."
            backLink="/"
        >
            <PerformanceMonitor metricLabel="Blocking Time" metricValue="High (~500ms)" />

            <div className="mb-8 p-4 bg-rose-500/10 border border-rose-500/20 rounded-lg text-rose-200">
                <p className="font-semibold">⚠️ Issues to Observe:</p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm opacity-90">
                    <li>Page load is blocked/janky because heavy components render immediately</li>
                    <li>Resources wasted on components the user hasn't seen yet</li>
                    <li>Lower Lighthouse performance score (TBT)</li>
                </ul>
            </div>

            <div className="flex justify-end mb-8">
                <Link href="/viewport-loading/optimized">
                    <Button>Switch to Optimized Version →</Button>
                </Link>
            </div>

            <div className="space-y-8">
                <div className="h-[50vh] flex items-center justify-center bg-neutral-900/50 rounded-xl border border-dashed border-neutral-700">
                    <p className="text-neutral-500">Scroll down to see the heavy components...</p>
                </div>

                {/* 5 Heavy components rendered immediately */}
                <HeavyComponent />
                <HeavyComponent />
                <HeavyComponent />
                <HeavyComponent />
                <HeavyComponent />
            </div>
        </Layout>
    );
}

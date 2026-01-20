"use client";

import { useState, memo, useCallback } from "react";
import Layout from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { PerformanceMonitor } from "@/components/PerformanceMonitor";

const ChildWithButton = memo(function ChildWithButton({ onClick }: { onClick: () => void }) {
    const start = performance.now();
    while (performance.now() - start < 10) { }

    return (
        <div className="p-4 bg-neutral-800 rounded border border-emerald-500/30 animate-pulse-short">
            <h4 className="font-bold text-emerald-400 mb-2">Child Component (Stable)</h4>
            <p className="text-xs text-neutral-400 mb-4">
                I do NOT re-render because "onClick" is stable thanks to useCallback.
            </p>
            <button onClick={onClick} className="text-xs bg-neutral-700 hover:bg-neutral-600 px-3 py-1 rounded transition-colors">
                Trigger Parent Alert
            </button>
        </div>
    );
});

export default function OptimizedCallback() {
    const [count, setCount] = useState(0);

    // Function is now stable across renders
    const handleClick = useCallback(() => {
        alert("Clicked!");
    }, []);

    return (
        <Layout
            title="useCallback: Optimized"
            description="We wrap the handler in useCallback. The function reference remains identical across renders, so the child's memo check passes."
            backLink="/re-render"
        >
            <PerformanceMonitor metricLabel="Parent Renders" metricValue={count} />

            <div className="flex justify-end mb-8">
                <Link href="/re-render/use-callback/unoptimized">
                    <Button variant="secondary">← Back to Unoptimized</Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card title="Parent State">
                    <div className="flex flex-col items-center gap-4 py-8">
                        <div className="text-4xl font-mono font-bold">{count}</div>
                        <Button onClick={() => setCount(c => c + 1)}>
                            Increment Counter
                        </Button>
                    </div>
                </Card>

                <Card title="Memoized Child">
                    <div className="space-y-4">
                        <ChildWithButton onClick={handleClick} />
                        <div className="bg-emerald-900/20 text-emerald-300 text-xs p-3 rounded border border-emerald-500/20 mt-4">
                            <strong>Profiler Tip:</strong><br />
                            React DevTools will show the child as "Did not render".
                        </div>
                    </div>
                </Card>
            </div>
        </Layout>
    );
}

/* eslint-disable react-hooks/purity */
"use client";

import { useState, memo } from "react";
import Layout from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { PerformanceMonitor } from "@/components/PerformanceMonitor";

// Child Component - Memoized!
const HeavyChild = memo(function HeavyChild({ label }: { label: string }) {
    // Simulate expensive render
    const start = performance.now();
    while (performance.now() - start < 10) { } // 10ms block

    return (
        <div className="p-4 bg-neutral-800 rounded border border-emerald-500/30 animate-pulse-short">
            <h4 className="font-bold text-emerald-400 mb-2">{label} (Memoized)</h4>
            <p className="text-xs text-neutral-400">
                I rendered at {new Date().toLocaleTimeString()}
            </p>
        </div>
    );
});

export default function OptimizedMemo() {
    const [count, setCount] = useState(0);

    return (
        <Layout
            title="React.memo: Optimized"
            description="The child component IS memoized with React.memo. It ignores parent updates if its props haven't changed."
            backLink="/re-render"
        >
            <PerformanceMonitor metricLabel="Parent Renders" metricValue={count} />

            <div className="flex justify-end mb-8">
                <Link href="/re-render/unoptimized">
                    <Button variant="secondary">← Back to Unoptimized</Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card title="Parent Component">
                    <div className="flex flex-col items-center gap-4 py-8">
                        <div className="text-4xl font-mono font-bold">{count}</div>
                        <Button onClick={() => setCount(c => c + 1)}>
                            Increment Parent State
                        </Button>
                        <p className="text-sm text-neutral-500 text-center">
                            Clicking this triggers a re-render of this Parent component.
                        </p>
                    </div>
                </Card>

                <Card title="Child Component">
                    <div className="space-y-4">
                        <p className="text-sm text-neutral-400 mb-2">
                            This child receives static props.
                        </p>
                        <HeavyChild label="Static Child" />
                        <div className="bg-emerald-900/20 text-emerald-300 text-xs p-3 rounded border border-emerald-500/20 mt-4">
                            <strong>Profiler Tip:</strong><br />
                            Record this. You will see HeavyChild has Did not render status (grayed out) during updates.
                        </div>
                    </div>
                </Card>
            </div>
        </Layout>
    );
}

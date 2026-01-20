/* eslint-disable react-hooks/purity */
"use client";

import { useState } from "react";
import Layout from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { PerformanceMonitor } from "@/components/PerformanceMonitor";

// Child Component - Not Memoized
function HeavyChild({ label }: { label: string }) {
    // Simulate expensive render
    const start = performance.now();
    while (performance.now() - start < 10) { } // 10ms block

    return (
        <div className="p-4 bg-neutral-800 rounded border border-neutral-700 animate-pulse-short">
            <h4 className="font-bold text-rose-400 mb-2">{label}</h4>
            <p className="text-xs text-neutral-400">
                I rendered at {new Date().toLocaleTimeString()}
            </p>
        </div>
    );
}

export default function UnoptimizedMemo() {
    const [count, setCount] = useState(0);

    return (
        <Layout
            title="React.memo: Unoptimized"
            description="The child component here is NOT memoized. Whenever the parent state changes (counter), the child re-renders needlessly even though its props are static."
            backLink="/re-render"
        >
            <PerformanceMonitor metricLabel="Parent Renders" metricValue={count} />

            <div className="flex justify-end mb-8">
                <Link href="/re-render/optimized">
                    <Button>Switch to Optimized Version →</Button>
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
                            This child receives static props. Watch it flash (re-render) whenever you click the parent button.
                        </p>
                        <HeavyChild label="Static Child" />
                        <div className="bg-rose-900/20 text-rose-300 text-xs p-3 rounded border border-rose-500/20 mt-4">
                            <strong>Profiler Tip:</strong><br />
                            Record this in React DevTools. You will see HeavyChild rendering every time UnoptimizedMemo renders.
                        </div>
                    </div>
                </Card>
            </div>
        </Layout>
    );
}

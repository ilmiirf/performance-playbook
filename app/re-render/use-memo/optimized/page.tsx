"use client";

import { useState, useMemo } from "react";
import Layout from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { PerformanceMonitor } from "@/components/PerformanceMonitor";

function calculateFactorial(n: number) {
    let result = 1;
    // Artificially slow it down
    const start = performance.now();
    while (performance.now() - start < 50) { } // Block for 50ms

    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

export default function OptimizedMemoCalc() {
    const [count, setCount] = useState(0);
    const [inputVal, setInputVal] = useState(10);

    // Memoized! Only runs when 'inputVal' changes.
    // Changing 'count' will NOT trigger this delay.
    const expensiveValue = useMemo(() => {
        return calculateFactorial(inputVal);
    }, [inputVal]);

    return (
        <Layout
            title="useMemo: Optimized"
            description="The calculation is wrapped in useMemo. It only re-runs when the input number changes, completely ignoring other state updates."
            backLink="/re-render"
        >
            <PerformanceMonitor metricLabel="Parent Renders" metricValue={count} />

            <div className="flex justify-end mb-8">
                <Link href="/re-render/use-memo/unoptimized">
                    <Button variant="secondary">← Back to Unoptimized</Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card title="Unrelated State">
                    <div className="flex flex-col items-center gap-4 py-8">
                        <div className="text-4xl font-mono font-bold">{count}</div>
                        <Button onClick={() => setCount(c => c + 1)}>
                            Increment Counter
                        </Button>
                        <p className="text-sm text-neutral-500 text-center text-emerald-400">
                            Click me! Fast and smooth. <br />
                            I no longer trigger the heavy math.
                        </p>
                    </div>
                </Card>

                <Card title="Heavy Calculation">
                    <div className="space-y-4">
                        <label className="block text-sm text-neutral-400">Calculate Factorial of:</label>
                        <input
                            type="number"
                            value={inputVal}
                            onChange={(e) => setInputVal(Number(e.target.value))}
                            className="w-full bg-neutral-900 border border-neutral-700 p-2 rounded focus:border-emerald-500"
                        />
                        <div className="text-2xl font-mono text-emerald-300 border-t border-neutral-800 pt-4">
                            Result: {expensiveValue}
                        </div>

                        <div className="bg-emerald-900/20 text-emerald-300 text-xs p-3 rounded border border-emerald-500/20 mt-4">
                            <strong>Profiler Tip:</strong><br />
                            When clicking Increment, the render duration is near 0ms. The 50ms penalty only happens when you change the input number.
                        </div>
                    </div>
                </Card>
            </div>
        </Layout>
    );
}

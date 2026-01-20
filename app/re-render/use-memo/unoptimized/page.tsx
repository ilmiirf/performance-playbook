"use client";

import { useState } from "react";
import Layout from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { PerformanceMonitor } from "@/components/PerformanceMonitor";

// Expensive function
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

export default function UnoptimizedMemoCalc() {
    const [count, setCount] = useState(0);
    const [inputVal, setInputVal] = useState(10);

    // This runs on EVERY render, blocking the UI
    // Even if we only changed 'count', this expensive math runs again.
    const expensiveValue = calculateFactorial(inputVal);

    return (
        <Layout
            title="useMemo: Unoptimized"
            description="We perform a heavy calculation (Factorial + 50ms artificial delay) directly in the component body. It runs on EVERY render."
            backLink="/re-render"
        >
            <PerformanceMonitor metricLabel="Parent Renders" metricValue={count} />

            <div className="flex justify-end mb-8">
                <Link href="/re-render/use-memo/optimized">
                    <Button>Switch to Optimized Version →</Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card title="Unrelated State">
                    <div className="flex flex-col items-center gap-4 py-8">
                        <div className="text-4xl font-mono font-bold">{count}</div>
                        <Button onClick={() => setCount(c => c + 1)}>
                            Increment Counter
                        </Button>
                        <p className="text-sm text-neutral-500 text-center text-rose-400">
                            Click me! Notice the lag? <br />
                            I shouldn't affect the factorial calculation, but I do.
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
                            className="w-full bg-neutral-900 border border-neutral-700 p-2 rounded"
                        />
                        <div className="text-2xl font-mono text-rose-300 border-t border-neutral-800 pt-4">
                            Result: {expensiveValue}
                        </div>

                        <div className="bg-rose-900/20 text-rose-300 text-xs p-3 rounded border border-rose-500/20 mt-4">
                            <strong>Profiler Tip:</strong><br />
                            The "Render Duration" for this component will be high (50ms+) every single time you click Increment.
                        </div>
                    </div>
                </Card>
            </div>
        </Layout>
    );
}

"use client";

import { useState, memo } from "react";
import Layout from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { PerformanceMonitor } from "@/components/PerformanceMonitor";

// Child IS memoized, but will still fail!
const ChildWithButton = memo(function ChildWithButton({ onClick }: { onClick: () => void }) {
    const start = performance.now();
    while (performance.now() - start < 10) { }

    return (
        <div className="p-4 bg-neutral-800 rounded border border-neutral-700 animate-pulse-short">
            <h4 className="font-bold text-rose-400 mb-2">Child Component</h4>
            <p className="text-xs text-neutral-400 mb-4">
                I am wrapped in React.memo, but I still re-render because "onClick" is a different function every time.
            </p>
            <button onClick={onClick} className="text-xs bg-neutral-700 hover:bg-neutral-600 px-3 py-1 rounded transition-colors">
                Trigger Parent Alert
            </button>
        </div>
    );
});

export default function UnoptimizedCallback() {
    const [count, setCount] = useState(0);

    // This function is recreated on every render
    const handleClick = () => {
        alert("Clicked!");
    };

    return (
        <Layout
            title="useCallback: Unoptimized"
            description="Even though the child is memoized, passing an inline function breaking memoization. The function is a NEW object on every render."
            backLink="/re-render"
        >
            <PerformanceMonitor metricLabel="Parent Renders" metricValue={count} />

            <div className="flex justify-end mb-8">
                <Link href="/re-render/use-callback/optimized">
                    <Button>Switch to Optimized Version →</Button>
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
                        <div className="bg-rose-900/20 text-rose-300 text-xs p-3 rounded border border-rose-500/20 mt-4">
                            <strong>Profiler Tip:</strong><br />
                            React DevTools will say: "Props changed: (onClick)". This confirms the function identity changed.
                        </div>
                    </div>
                </Card>
            </div>
        </Layout>
    );
}

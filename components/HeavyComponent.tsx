"use client";

import { useEffect, useState } from "react";
import { Card } from "./ui/Card";

export default function HeavyComponent() {
    const [data, setData] = useState<string[]>([]);

    // Artificial slow initialization logic
    // This simulates expensive computation that blocks the main thread or expensive rendering
    if (typeof window !== 'undefined') {
        const start = performance.now();
        while (performance.now() - start < 100) {
            // Block main thread for 100ms per instance
        }
    }

    useEffect(() => {
        // Simulate data crunching on mount
        const items = [];
        for (let i = 0; i < 1000; i++) {
            items.push(`Item ${i} - ${Math.random()}`);
        }
        setData(items);
    }, []);

    return (
        <Card className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 border-indigo-500/50">
            <h3 className="text-xl font-bold mb-4 text-indigo-300">Heavy Component</h3>
            <p className="mb-4 text-neutral-400">
                I am a very heavy component. I blocked the main thread for ~100ms when I started rendering.
                I also have 1000 DOM nodes below.
            </p>

            <div className="h-64 overflow-y-auto bg-black/40 p-4 rounded border border-indigo-500/30 text-xs font-mono">
                {data.map((item, i) => (
                    <div key={i} className="py-1 border-b border-indigo-500/10 text-indigo-200/70">
                        {item}
                    </div>
                ))}
            </div>
        </Card>
    );
}

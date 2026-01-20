"use client";

import { useState } from "react";
import Layout from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { PerformanceMonitor } from "@/components/PerformanceMonitor";

// No memoization
function ListItem({ item, onItemClick }: { item: string, onItemClick: (item: string) => void }) {
    // Simulate render cost
    const start = performance.now();
    while (performance.now() - start < 3) { }

    return (
        <div
            onClick={() => onItemClick(item)}
            className="p-2 bg-neutral-800 border border-neutral-700 rounded cursor-pointer hover:bg-neutral-700 animate-pulse-short"
        >
            {item}
        </div>
    );
}

// No memoization
function List({ items, onItemClick }: { items: string[], onItemClick: (item: string) => void }) {
    return (
        <div className="grid grid-cols-2 gap-2">
            {items.map(item => (
                <ListItem key={item} item={item} onItemClick={onItemClick} />
            ))}
        </div>
    );
}

export default function UnoptimizedCombined() {
    const [count, setCount] = useState(0);
    const [items] = useState(Array.from({ length: 20 }, (_, i) => `Item ${i + 1}`));
    const [selected, setSelected] = useState<string | null>(null);

    // Recreated every render
    const handleItemClick = (item: string) => {
        setSelected(item);
    };

    // Re-calculated every render (filtering logic simulated)
    const filteredItems = items.filter(i => i.toLowerCase().includes("item"));

    return (
        <Layout
            title="Combined: Unoptimized"
            description="A dashboard with independent state. Every small update triggers a full re-render of the entire list. 20 items x 3ms overhead = ~60ms lag per click."
            backLink="/re-render"
        >
            <PerformanceMonitor metricLabel="Parent Renders" metricValue={count} />

            <div className="flex justify-end mb-8">
                <Link href="/re-render/combined/optimized">
                    <Button>Switch to Optimized Version →</Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card title="Global State" className="md:col-span-1">
                    <div className="flex flex-col items-center gap-4 py-4">
                        <div className="text-4xl font-mono font-bold text-rose-400">{count}</div>
                        <Button onClick={() => setCount(c => c + 1)}>
                            Simulate Global Update
                        </Button>
                        <div className="mt-4 p-3 bg-neutral-800 text-xs text-neutral-400 rounded w-full">
                            Selected: {selected || "None"}
                        </div>
                    </div>
                </Card>

                <Card title="Interactive List (Unoptimized)" className="md:col-span-2">
                    <List items={filteredItems} onItemClick={handleItemClick} />
                </Card>
            </div>
        </Layout>
    );
}

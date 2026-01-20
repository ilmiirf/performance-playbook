"use client";

import { useState, memo, useCallback, useMemo } from "react";
import Layout from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { PerformanceMonitor } from "@/components/PerformanceMonitor";

// Optimized: specific item render
const ListItem = memo(function ListItem({ item, onItemClick }: { item: string, onItemClick: (item: string) => void }) {
    // Simulate render cost
    const start = performance.now();
    while (performance.now() - start < 3) { }

    return (
        <div
            onClick={() => onItemClick(item)}
            className="p-2 bg-neutral-800 border border-emerald-500/20 rounded cursor-pointer hover:bg-neutral-700 animate-pulse-short"
        >
            {item}
        </div>
    );
});

// Optimized: List wrapper
const List = memo(function List({ items, onItemClick }: { items: string[], onItemClick: (item: string) => void }) {
    return (
        <div className="grid grid-cols-2 gap-2">
            {items.map(item => (
                <ListItem key={item} item={item} onItemClick={onItemClick} />
            ))}
        </div>
    );
});

export default function OptimizedCombined() {
    const [count, setCount] = useState(0);
    const [items] = useState(Array.from({ length: 20 }, (_, i) => `Item ${i + 1}`));
    const [selected, setSelected] = useState<string | null>(null);

    // 1. Stable Handler
    const handleItemClick = useCallback((item: string) => {
        setSelected(item);
    }, []);

    // 2. Memoized Data (simulated filter)
    const filteredItems = useMemo(() => {
        return items.filter(i => i.toLowerCase().includes("item"));
    }, [items]);

    return (
        <Layout
            title="Combined: Optimized"
            description="Using Memo, Callback, and Memoized Data together. Global updates affect the parent ONLY. The list stays static."
            backLink="/re-render"
        >
            <PerformanceMonitor metricLabel="Parent Renders" metricValue={count} />

            <div className="flex justify-end mb-8">
                <Link href="/re-render/combined/unoptimized">
                    <Button variant="secondary">← Back to Unoptimized</Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card title="Global State" className="md:col-span-1">
                    <div className="flex flex-col items-center gap-4 py-4">
                        <div className="text-4xl font-mono font-bold text-emerald-400">{count}</div>
                        <Button onClick={() => setCount(c => c + 1)}>
                            Simulate Global Update
                        </Button>
                        <div className="mt-4 p-3 bg-neutral-800 text-xs text-neutral-400 rounded w-full">
                            Selected: {selected || "None"}
                        </div>
                    </div>
                </Card>

                <Card title="Interactive List (Optimized)" className="md:col-span-2">
                    <List items={filteredItems} onItemClick={handleItemClick} />
                </Card>
            </div>
        </Layout>
    );
}

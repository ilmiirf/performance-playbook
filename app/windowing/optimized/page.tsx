"use client";

import Layout from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { PerformanceMonitor } from "@/components/PerformanceMonitor";
import { useVirtualizer } from '@tanstack/react-virtual';
import { useRef } from 'react';

// Generate 10k items
const items = Array.from({ length: 10000 }).map((_, i) => ({
    id: i,
    name: `Item #${i + 1}`,
    description: `Detailed description for item ${i + 1}. This represents a heavier DOM node with more text content. Random hash: ${Math.random().toString(36).substring(7)}`,
    image: `https://picsum.photos/seed/${i}/100/100`
}));

export default function OptimizedWindowing() {
    const parentRef = useRef<HTMLDivElement>(null);

    const rowVirtualizer = useVirtualizer({
        count: items.length,
        getScrollElement: () => parentRef.current,
        estimateSize: () => 100, // Taller estimation for heavier rows
        overscan: 5,
    });

    return (
        <Layout
            title="Windowing: Optimized"
            description="This page also has 10,000 items, but only renders the visible ones utilizing '@tanstack/react-virtual'."
            backLink="/"
        >
            <PerformanceMonitor metricLabel="DOM Nodes" metricValue={`~${rowVirtualizer.getVirtualItems().length + 5}`} />

            <div className="mb-8 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-200">
                <p className="font-semibold">✅ Optimizations Applied:</p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm opacity-90">
                    <li>Virtualization means only visible items exist in DOM</li>
                    <li>Massive memory savings (10k items would crash low-end devices)</li>
                    <li>Smooth 60 FPS scrolling</li>
                </ul>
            </div>

            <div className="flex justify-end mb-8">
                <Link href="/windowing/unoptimized">
                    <Button variant="secondary">← Back to Unoptimized</Button>
                </Link>
            </div>

            <div
                ref={parentRef}
                className="h-[500px] border border-neutral-700 rounded-xl bg-neutral-900 shadow-inner overflow-auto"
            >
                <div
                    style={{
                        height: `${rowVirtualizer.getTotalSize()}px`,
                        width: '100%',
                        position: 'relative',
                    }}
                >
                    {rowVirtualizer.getVirtualItems().map((virtualRow) => {
                        const item = items[virtualRow.index];
                        return (
                            <div
                                key={virtualRow.key}
                                style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: `${virtualRow.size}px`,
                                    transform: `translateY(${virtualRow.start}px)`,
                                }}
                                className="p-4 border-b border-neutral-800 hover:bg-neutral-800 transition-colors flex items-center gap-4"
                            >
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-16 h-16 rounded-md object-cover bg-neutral-800 flex-shrink-0"
                                    loading="lazy"
                                />
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-baseline gap-2 mb-1">
                                        <h4 className="font-medium text-neutral-200 truncate">{item.name}</h4>
                                        <span className="text-xs font-mono text-neutral-600">ID: {item.id}</span>
                                    </div>
                                    <p className="text-sm text-neutral-500 line-clamp-2">{item.description}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </Layout>
    );
}

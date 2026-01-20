"use client";

import { useState, useEffect } from "react";
import Layout from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { PerformanceMonitor } from "@/components/PerformanceMonitor";

// Generate 10k items
const items = Array.from({ length: 10000 }).map((_, i) => ({
    id: i,
    name: `Item #${i + 1}`,
    description: `Detailed description for item ${i + 1}. This represents a heavier DOM node with more text content. Random hash: ${Math.random().toString(36).substring(7)}`,
    image: `https://picsum.photos/seed/${i}/100/100`
}));

export default function UnoptimizedWindowing() {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setIsClient(true);
    }, []);

    return (
        <Layout
            title="Windowing: Unoptimized"
            description="This page renders 10,000 DOM nodes at once. Scroll performance should be noticeably jerky and initial render is slow."
            backLink="/"
        >
            <PerformanceMonitor metricLabel="DOM Nodes" metricValue="10,000+" />

            <div className="mb-8 p-4 bg-rose-500/10 border border-rose-500/20 rounded-lg text-rose-200">
                <p className="font-semibold">⚠️ Issues to Observe:</p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm opacity-90">
                    <li>High memory usage</li>
                    <li>Slow main thread (FPS drops when scrolling)</li>
                    <li>Browser may show Page Unresponsive warning</li>
                    <li>Slow searching or filtering (if implemented)</li>
                </ul>
            </div>

            <div className="flex justify-end mb-8">
                <Link href="/windowing/optimized">
                    <Button>Switch to Optimized Version →</Button>
                </Link>
            </div>

            <div className="h-[500px] overflow-y-auto border border-neutral-700 rounded-xl bg-neutral-900 shadow-inner">
                {isClient && items.map((item) => (
                    <div key={item.id} className="p-4 border-b border-neutral-800 hover:bg-neutral-800 transition-colors flex items-center gap-4">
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
                ))}
                {!isClient && <div className="p-8 text-center text-neutral-500">Preparing 10,000 items...</div>}
            </div>
        </Layout>
    );
}

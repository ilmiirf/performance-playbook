"use client";

import { useState, useEffect } from "react";
import Layout from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Loader2 } from "lucide-react";
import { PerformanceMonitor } from "@/components/PerformanceMonitor";

type Post = {
    id: number;
    title: string;
    body: string;
};

export default function UnoptimizedCaching() {
    const [data, setData] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch data on mount every single time
        const fetchData = async () => {
            setLoading(true);
            // Artificial delay to make it painful
            await new Promise(r => setTimeout(r, 1500));

            const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
            const posts = await res.json();
            setData(posts);
            setLoading(false);
        };

        fetchData();
    }, []);

    return (
        <Layout
            title="Caching: Unoptimized"
            description="Navigate away and come back. This page will reload the data EVERY time, showing a spinner and waiting 1.5s."
            backLink="/"
        >
            <PerformanceMonitor metricLabel="Data Source" metricValue="Network (Slow)" />

            <div className="mb-8 p-4 bg-rose-500/10 border border-rose-500/20 rounded-lg text-rose-200">
                <p className="font-semibold">⚠️ Issues to Observe:</p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm opacity-90">
                    <li>Full loading state on every visit</li>
                    <li>Layout potentially jumping (if not handled)</li>
                    <li>Unnecessary network requests</li>
                    <li>Poor user experience (waiting)</li>
                </ul>
            </div>

            <div className="flex justify-end mb-8">
                <Link href="/caching/optimized">
                    <Button>Switch to Optimized Version →</Button>
                </Link>
            </div>

            <div className="space-y-4">
                {loading ? (
                    <div className="flex flex-col items-center justify-center p-12 text-neutral-500">
                        <Loader2 className="animate-spin mb-4" size={32} />
                        <p>Fetching data (simulated slow network)...</p>
                    </div>
                ) : (
                    data.map(post => (
                        <Card key={post.id} title={post.title}>
                            <p className="text-neutral-400 text-sm">{post.body}</p>
                        </Card>
                    ))
                )}
            </div>
        </Layout>
    );
}

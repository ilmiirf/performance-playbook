"use client";

import Layout from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Loader2, Database } from "lucide-react";
import { PerformanceMonitor } from "@/components/PerformanceMonitor";
import { useQuery } from "@tanstack/react-query";

type Post = {
    id: number;
    title: string;
    body: string;
};

const fetchPosts = async () => {
    // Artificial delay still exists! But caching hides it on subsequent visits.
    await new Promise(r => setTimeout(r, 1500));
    const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
    return res.json() as Promise<Post[]>;
};

export default function OptimizedCaching() {
    const { data, isLoading, isFetching } = useQuery({
        queryKey: ['posts'],
        queryFn: fetchPosts,

        // 1. Durasi data dianggap "Fresh" (dalam milidetik)
        // Selama data fresh, TanStack Query tidak akan melakukan refetch otomatis.
        staleTime: 60 * 1000, // 1 Menit

        // 2. Durasi data disimpan di memori (Garbage Collection Time)
        // Jika komponen di-unmount, data tetap di cache selama waktu ini sebelum dihapus.
        gcTime: 5 * 60 * 1000, // 5 Menit (Default)

        // 3. Konfigurasi Refetch Otomatis (Background)
        refetchOnWindowFocus: true, // Refetch jika user kembali ke tab browser ini
        refetchOnMount: true,       // Refetch jika komponen baru muncul (jika data sudah stale)
        refetchOnReconnect: true,   // Refetch jika internet sempat mati lalu nyala lagi

        // 4. Retry Logic jika API Error
        retry: 3,                   // Coba lagi 3 kali sebelum menampilkan error
        retryDelay: (attempt) => Math.min(attempt * 1000, 30000), // Exponential backoff

        // 5. Optimasi Performa
        enabled: true,              // Set false jika ingin fetch manual (misal tunggu ID ada)

    });

    return (
        <Layout
            title="Caching: Optimized"
            description="Navigate away and come back. The data appears INSTANTLY because it is cached. No loading spinner."
            backLink="/"
        >
            <PerformanceMonitor
                metricLabel="Data Source"
                metricValue={isFetching ? "Network (Refetching)" : "Cache (Instant)"}
            />

            <div className="mb-8 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-200">
                <p className="font-semibold">✅ Optimizations Applied:</p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm opacity-90">
                    <li>`TanStack Query` caches the response</li>
                    <li>Instant render on navigation (no loading state)</li>
                    <li>Background validation (stale-while-revalidate pattern)</li>
                    <li>Deduplication of requests</li>
                </ul>
            </div>

            <div className="flex justify-end mb-8">
                <Link href="/caching/unoptimized">
                    <Button variant="secondary">← Back to Unoptimized</Button>
                </Link>
            </div>

            <div className="space-y-4">
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center p-12 text-neutral-500">
                        <Loader2 className="animate-spin mb-4" size={32} />
                        <p>Initial fetch (simulated slow network)...</p>
                    </div>
                ) : (
                    <>
                        {isFetching && (
                            <div className="text-xs text-emerald-500 flex items-center gap-2 mb-2">
                                <Loader2 size={12} className="animate-spin" />
                                Refreshing background data...
                            </div>
                        )}
                        {data?.map(post => (
                            <Card key={post.id} title={post.title} className="hover:border-emerald-500/30 transition-colors">
                                <div className="flex items-center gap-2 mb-2 text-xs text-emerald-700 font-mono uppercase tracking-wider">
                                    <Database size={12} />
                                    Cached Data
                                </div>
                                <p className="text-neutral-400 text-sm">{post.body}</p>
                            </Card>
                        ))}
                    </>
                )}
            </div>
        </Layout>
    );
}

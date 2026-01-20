"use client";

import Layout from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { PerformanceMonitor } from "@/components/PerformanceMonitor";

// Large image URLs (using uncompressed picsum images)
const images = Array.from({ length: 8 }).map((_, i) => ({
    id: i,
    src: `https://picsum.photos/seed/${i + 100}/4000/3000`, // Intentionally requesting huge dimensions
    alt: `Unoptimized Image ${i + 1}`,
}));

export default function UnoptimizedImages() {
    return (
        <Layout
            title="Image Optimization: Unoptimized"
            description="This page uses standard <img> tags with massive source images (4000x3000px). No lazy loading, no compression, no sizing attributes."
            backLink="/"
        >
            <PerformanceMonitor metricLabel="Est. Transfer Size" metricValue="~25MB+" />

            <div className="mb-8 p-4 bg-rose-500/10 border border-rose-500/20 rounded-lg text-rose-200">
                <p className="font-semibold">⚠️ Issues to Observe:</p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm opacity-90">
                    <li>Slow initial page load</li>
                    <li>Layout shifts (CLS) as images load</li>
                    <li>High bandwidth usage (downloading 4k images for small cards)</li>
                    <li>Browser main thread blocking</li>
                </ul>
            </div>

            <div className="flex justify-end mb-8">
                <Link href="/images/optimized">
                    <Button>Switch to Optimized Version →</Button>
                </Link>
            </div>


            <div className="mb-12">
                <h2 className="text-xl font-semibold mb-4 text-rose-400">Hero Image (LCP Candidate)</h2>
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-2xl border border-neutral-800 bg-neutral-900">
                    {/* Anti-pattern: Lazy loading the LCP image */}
                    <img
                        src="/images/food-1.png"
                        alt="Delicious Food Hero"
                        loading="lazy"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                        <div>
                            <h3 className="text-3xl font-bold text-white mb-2">Delayed LCP</h3>
                            <p className="text-rose-300">Loaded with loading="lazy"</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {images.map((img) => (
                    <div key={img.id} className="bg-neutral-900 rounded-xl overflow-hidden border border-neutral-800 shadow-xl">
                        {/* Creates layout shift because no height is specified */}
                        <img
                            src={img.src}
                            alt={img.alt}
                            className="w-full object-cover"
                        />
                        <div className="p-4">
                            <h3 className="font-medium text-neutral-300">High Res Photo #{img.id + 1}</h3>
                            <p className="text-xs text-neutral-500 mt-1">Format: JPEG (Original)</p>
                        </div>
                    </div>
                ))}
            </div>
        </Layout>
    );
}

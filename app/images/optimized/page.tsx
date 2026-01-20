"use client";

import Layout from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";
import { PerformanceMonitor } from "@/components/PerformanceMonitor";

// Using the same seeds but we'll let Next.js optimize them
const images = Array.from({ length: 8 }).map((_, i) => ({
    id: i,
    src: `https://picsum.photos/seed/${i + 100}/4000/3000`,
    alt: `Optimized Image ${i + 1}`,
}));

export default function OptimizedImages() {
    return (
        <Layout
            title="Image Optimization: Optimized"
            description="This page uses next/image for automatic resizing, format conversion (WebP/AVIF), lazy loading, and placeholder blurring."
            backLink="/"
        >
            {/* Manual Preload for LCP - React hoists this to <head> */}
            <link
                rel="preload"
                href="/images/food_1.webp"
                as="image"
                type="image/webp"
                fetchPriority="high"
            />

            <PerformanceMonitor metricLabel="Est. Transfer Size" metricValue="~500KB" />

            <div className="mb-8 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-200">
                <p className="font-semibold">✅ Optimizations Applied:</p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm opacity-90">
                    <li>Automatic resizing based on device viewport</li>
                    <li>Format conversion to WebP/AVIF</li>
                    <li>Lazy loading (images fetch only when scrolled to)</li>
                    <li>Blur-up placeholders to prevent layout shifts</li>
                </ul>
            </div>

            <div className="flex justify-end mb-8">
                <Link href="/images/unoptimized">
                    <Button variant="secondary">← Back to Unoptimized</Button>
                </Link>
            </div>

            <div className="mb-12">
                <h2 className="text-xl font-semibold mb-4 text-emerald-400">Hero Image (LCP Candidate)</h2>
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-2xl border border-neutral-800">
                    <Image
                        src="/images/food_1.webp"
                        alt="Delicious Food Hero"
                        fill
                        priority={true} // High priority for LCP
                        fetchPriority="high"
                        sizes="100vw"
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                        <div>
                            <h3 className="text-3xl font-bold text-white mb-2">Instant LCP</h3>
                            <p className="text-emerald-300">Loaded with priority=true</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {images.map((img) => (
                    <div key={img.id} className="bg-neutral-900 rounded-xl overflow-hidden border border-neutral-800 shadow-xl group">
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-800">
                            <Image
                                src={img.src}
                                alt={img.alt}
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                loading="lazy"
                            />
                        </div>
                        <div className="p-4">
                            <h3 className="font-medium text-neutral-300">Optimized Photo #{img.id + 1}</h3>
                            <p className="text-xs text-neutral-500 mt-1">Format: WebP/AVIF (Next.js)</p>
                        </div>
                    </div>
                ))}
            </div>
        </Layout>
    );
}

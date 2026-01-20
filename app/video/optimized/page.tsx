"use client";

import { useState, useRef, useEffect } from "react";
import Layout from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";
import { Play } from "lucide-react";
import { PerformanceMonitor } from "@/components/PerformanceMonitor";

const VIDEO_URL = "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";
const POSTER_URL = "https://storage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg";

export default function OptimizedVideo() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [inView, setInView] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Intersection Observer to only load logic when near viewport
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    setInView(true);
                    observer.disconnect();
                }
            },
            { rootMargin: "200px" }
        );

        if (containerRef.current) {
            observer.observe(containerRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <Layout
            title="Video Optimization: Optimized"
            description="This video is lazy-loaded. It only effectively loads when you click play. A lightweight poster image is shown initially."
            backLink="/"
        >
            <PerformanceMonitor metricLabel="Initial Bandwidth" metricValue="Minimal" />

            <div className="mb-8 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-200">
                <p className="font-semibold">✅ Optimizations Applied:</p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm opacity-90">
                    <li>Video element not even rendered until needed (or near viewport)</li>
                    <li>Click-to-play avoids wasted bandwidth</li>
                    <li>Uses a lightweight poster image initially</li>
                    <li>Preload set to 'none' until interaction</li>
                </ul>
            </div>

            <div className="flex justify-end mb-8">
                <Link href="/video/unoptimized">
                    <Button variant="secondary">← Back to Unoptimized</Button>
                </Link>
            </div>

            <div
                ref={containerRef}
                className="max-w-4xl mx-auto bg-neutral-900 rounded-xl overflow-hidden shadow-2xl relative aspect-video group"
            >
                {!isPlaying ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-black">
                        {/* Optimization: Poster Image */}
                        <Image
                            src={POSTER_URL}
                            alt="Video Poster"
                            fill
                            priority={true}
                            fetchPriority="high"
                            className="object-cover opacity-80 group-hover:opacity-60 transition-opacity"
                        />

                        <button
                            onClick={() => setIsPlaying(true)}
                            className="absolute z-10 w-20 h-20 bg-rose-500 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform group-hover:bg-rose-400"
                            aria-label="Play Video"
                        >
                            <Play fill="currentColor" className="ml-1" size={32} />
                        </button>

                        {!inView && <span className="text-neutral-500 text-sm absolute bottom-4">Loading Video Component...</span>}
                    </div>
                ) : (
                    <video
                        src={VIDEO_URL}
                        className="w-full h-full"
                        autoPlay
                        controls
                        preload="metadata"
                    />
                )}
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 opacity-30">
                {[1, 2, 3].map(i => (
                    <div key={i} className="h-40 bg-neutral-800 rounded-lg"></div>
                ))}
            </div>
        </Layout>
    );
}

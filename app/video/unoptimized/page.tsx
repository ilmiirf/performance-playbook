"use client";

import Layout from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { PerformanceMonitor } from "@/components/PerformanceMonitor";

const VIDEO_URL = "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

export default function UnoptimizedVideo() {
    return (
        <Layout
            title="Video Optimization: Unoptimized"
            description="This page loads a large video immediately and autoplays it. This eats up bandwidth and CPU before the user may even want to watch it."
            backLink="/"
        >
            <PerformanceMonitor metricLabel="Initial Bandwidth" metricValue="High" />

            <div className="mb-8 p-4 bg-rose-500/10 border border-rose-500/20 rounded-lg text-rose-200">
                <p className="font-semibold">⚠️ Issues to Observe:</p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm opacity-90">
                    <li>Video file starts downloading immediately (wasted data)</li>
                    <li>Autoplay consumes CPU/GPU resources</li>
                    <li>Browser may block autoplay with sound, causing UX issues</li>
                    <li>No placeholder while loading (blank space)</li>
                </ul>
            </div>

            <div className="flex justify-end mb-8">
                <Link href="/video/optimized">
                    <Button>Switch to Optimized Version →</Button>
                </Link>
            </div>

            <div className="max-w-4xl mx-auto bg-black rounded-xl overflow-hidden shadow-2xl">
                {/* Unoptimized: Autoplay, Preload Auto, No Poster */}
                <video
                    src={VIDEO_URL}
                    className="w-full h-auto"
                    autoPlay
                    muted
                    loop
                    controls
                    preload="auto"
                />
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 opacity-50 pointer-events-none blur-[1px]">
                {/* Fake content below to simulate a long scroll page */}
                {[1, 2, 3].map(i => (
                    <div key={i} className="h-40 bg-neutral-900 rounded-lg"></div>
                ))}
            </div>
        </Layout>
    );
}

import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { ArrowRight, BrainCircuit, Activity, Zap, Layers } from "lucide-react";
import Layout from "@/components/ui/Layout";

const demos = [
    {
        title: "React.memo",
        description: "Prevent child re-renders when props are unchanged.",
        icon: BrainCircuit,
        href: "/re-render/memo",
    },
    {
        title: "useCallback",
        description: "Prevent function identity changes from breaking memoization.",
        icon: Activity,
        href: "/re-render/use-callback",
    },
    {
        title: "useMemo",
        description: "Cache expensive calculations to avoid re-computing on every render.",
        icon: Zap,
        href: "/re-render/use-memo",
    },
    {
        title: "Combined",
        description: "Putting it all together for a highly optimized component tree.",
        icon: Layers,
        href: "/re-render/combined",
    },
];

export default function ReRenderDashboard() {
    return (
        <Layout
            title="Re-render Optimizations"
            description="Explore specific React re-render optimization techniques. Open React DevTools Profiler to visualize the differences."
            backLink="/"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {demos.map((demo, idx) => (
                    <div key={idx} className="group relative">
                        <Card gradient className="h-full flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300">
                            <div>
                                <div className="w-12 h-12 rounded-lg bg-neutral-800 flex items-center justify-center mb-6 text-fuchsia-400 group-hover:text-fuchsia-300 group-hover:bg-neutral-700 transition-colors">
                                    <demo.icon size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-neutral-200 mb-3 group-hover:text-white transition-colors">
                                    {demo.title}
                                </h3>
                                <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                                    {demo.description}
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-3 mt-auto relative z-20">
                                <Link href={`${demo.href}/unoptimized`} className="w-full">
                                    <button className="w-full py-2 px-3 rounded-md bg-neutral-800 hover:bg-rose-900/40 hover:text-rose-200 text-neutral-400 text-xs font-medium transition-colors border border-transparent hover:border-rose-500/30">
                                        Unoptimized
                                    </button>
                                </Link>
                                <Link href={`${demo.href}/optimized`} className="w-full">
                                    <button className="w-full py-2 px-3 rounded-md bg-neutral-800 hover:bg-emerald-900/40 hover:text-emerald-200 text-neutral-400 text-xs font-medium transition-colors border border-transparent hover:border-emerald-500/30 flex items-center justify-center gap-1">
                                        Optimized <ArrowRight size={10} />
                                    </button>
                                </Link>
                            </div>
                        </Card>
                    </div>
                ))}
            </div>
        </Layout>
    );
}

import { useState } from "react";
import {
    Sparkles,
    BarChart3,
    Clock,
    MessageSquarePlus,
    ArrowRight,
    TrendingUp,
    FileText,
    Filter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const categories = ["All Ideas", "Tech Strategy", "Product Dev", "Growth Hacking", "Personal"];

const thoughts = [
    {
        id: "1",
        category: "Tech Trends",
        categoryVariant: "default" as const,
        editedAgo: "4m ago",
        title: "The paradox of local-first AI infrastructures",
        body: 'Founders are overlooking the privacy moat. Running Llama 3 on-prem isn\'t just a cost play, it\'s a trust play. SaaS companies that don\'t offer a local-first bridge will lose the enterprise sector in 2025. We need to frame this as "Sovereign SaaS".',
        reach: "45k - 60k",
        bestTime: "9:00 AM EST",
    },
    {
        id: "2",
        category: "Product Updates",
        categoryVariant: "purple" as const,
        editedAgo: "2h ago",
        title: "V2 launch reflections: Why minimalism won",
        body: 'The feedback loop was clear: users didn\'t want more features, they wanted fewer clicks. Our "one-click refine" is the hero feature. Post idea: Show the comparison between V1 complexity vs V2 clarity. Data-driven storytelling.',
        reach: "12k - 18k",
        bestTime: "11:30 AM EST",
    },
];

const trendItems = [
    {
        label: "Rising Topic",
        labelColor: "text-primary",
        tag: "#AgenticWorkflows",
        desc: "Founders are discussing LLM agents replacing middle-management.",
    },
    {
        label: "Hot Debate",
        labelColor: "text-orange-400",
        tag: "Local LLMs vs Cloud APIs",
        desc: "High engagement on privacy-focused infrastructure threads.",
    },
];

const scheduled = [
    { time: "Today, 2:45 PM", text: "Why the next unicorn will have zero employees...", active: true },
    { time: "Tomorrow, 9:15 AM", text: "The 10-minute audit for your tech stack...", active: false },
];

export default function DashboardPage() {
    const [activeFilter, setActiveFilter] = useState("All Ideas");

    return (
        <>
            {/* Main Content */}
            <main className="flex-1 overflow-y-auto bg-[#080a0b] p-8">
                <div className="max-w-5xl mx-auto">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="flex size-2 rounded-full bg-primary shadow-[0_0_8px_#0db9f2]" />
                                <span className="text-xs font-medium text-primary tracking-wide uppercase">
                                    Active Session
                                </span>
                            </div>
                            <h1 className="text-4xl font-extrabold text-slate-100 tracking-tight">
                                Current Thoughts
                            </h1>
                            <p className="text-slate-400 mt-2 text-lg">
                                Refining raw perspectives into high-authority narratives.
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="flex -space-x-2">
                                <div className="size-8 rounded-full border-2 border-background-dark bg-card-dark flex items-center justify-center">
                                    <FileText className="size-3 text-slate-400" />
                                </div>
                                <div className="size-8 rounded-full border-2 border-background-dark bg-card-dark flex items-center justify-center">
                                    <Sparkles className="size-3 text-primary" />
                                </div>
                            </div>
                            <span className="text-xs text-slate-500 font-medium">Auto-saving enabled</span>
                        </div>
                    </div>

                    {/* Filters */}
                    <div className="flex items-center gap-3 mb-8 overflow-x-auto pb-2">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveFilter(cat)}
                                className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${activeFilter === cat
                                        ? "bg-primary text-background-dark"
                                        : "bg-card-dark text-slate-300 border border-border-dark hover:border-slate-600"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                        <div className="flex-1" />
                        <button className="flex items-center gap-1 text-slate-400 hover:text-slate-100 text-xs font-medium">
                            <Filter className="size-3.5" />
                            Sort by Recent
                        </button>
                    </div>

                    {/* Thought Cards */}
                    <div className="grid grid-cols-1 gap-6">
                        {thoughts.map((t) => (
                            <div
                                key={t.id}
                                className="glass-card rounded-2xl p-6 transition-all hover:border-primary/30 group"
                            >
                                <div className="flex items-start justify-between gap-6">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-3">
                                            <Badge variant={t.categoryVariant}>{t.category}</Badge>
                                            <span className="text-slate-500 text-[10px]">Edited {t.editedAgo}</span>
                                        </div>
                                        <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-primary transition-colors">
                                            {t.title}
                                        </h3>
                                        <p className="text-slate-400 leading-relaxed mb-6">{t.body}</p>
                                        <div className="flex items-center gap-6">
                                            <div className="flex items-center gap-2 text-slate-500 text-xs">
                                                <BarChart3 className="size-3.5" />
                                                Est. Reach: {t.reach}
                                            </div>
                                            <div className="flex items-center gap-2 text-slate-500 text-xs">
                                                <Clock className="size-3.5" />
                                                Best time: {t.bestTime}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <Button className="gap-2 rounded-xl shadow-[0_4px_20px_rgba(13,185,242,0.2)] hover:scale-[1.02] active:scale-95">
                                            <Sparkles className="size-4" />
                                            Refine with AI
                                        </Button>
                                        <Button variant="secondary" className="rounded-xl">
                                            Open Editor
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Empty State */}
                        <div className="border-2 border-dashed border-border-dark rounded-2xl p-8 flex flex-col items-center justify-center text-center">
                            <div className="size-12 rounded-full bg-card-dark flex items-center justify-center mb-4">
                                <MessageSquarePlus className="size-5 text-slate-500" />
                            </div>
                            <h4 className="text-slate-300 font-semibold">Have another breakthrough?</h4>
                            <p className="text-slate-500 text-sm mt-1 mb-4">
                                Drop a raw idea here and let AI structure it for you.
                            </p>
                            <button className="text-primary text-sm font-bold flex items-center gap-2 hover:underline">
                                Start new draft <ArrowRight className="size-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            {/* Right Sidebar */}
            <aside className="w-80 border-l border-border-dark p-6 hidden xl:flex flex-col gap-8 bg-background-dark/30">
                {/* Trend Watch */}
                <div>
                    <h3 className="text-sm font-bold text-slate-100 mb-4 flex items-center gap-2">
                        <TrendingUp className="size-4 text-primary" />
                        Trend Watch
                    </h3>
                    <div className="space-y-4">
                        {trendItems.map((item) => (
                            <div key={item.tag} className="p-3 rounded-lg bg-card-dark border border-border-dark">
                                <p className={`text-[10px] font-bold mb-1 uppercase tracking-tighter ${item.labelColor}`}>
                                    {item.label}
                                </p>
                                <p className="text-xs font-semibold text-slate-200">{item.tag}</p>
                                <p className="text-[10px] text-slate-500 mt-1">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Scheduled Queue */}
                <div>
                    <h3 className="text-sm font-bold text-slate-100 mb-4 flex items-center gap-2">
                        <FileText className="size-4 text-primary" />
                        Scheduled Queue
                    </h3>
                    <div className="space-y-3">
                        {scheduled.map((s) => (
                            <div key={s.time} className="flex gap-3">
                                <div className="flex-none flex flex-col items-center">
                                    <div className={`size-2 rounded-full mb-1 ${s.active ? "bg-primary" : "bg-slate-700"}`} />
                                    <div className="w-px flex-1 bg-border-dark" />
                                </div>
                                <div className="pb-4">
                                    <p className="text-xs font-bold text-slate-300">{s.time}</p>
                                    <p className="text-[11px] text-slate-500 truncate w-48">{s.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full text-center text-xs text-slate-500 font-medium hover:text-slate-300 transition-colors mt-2">
                        View Full Calendar
                    </button>
                </div>
            </aside>
        </>
    );
}

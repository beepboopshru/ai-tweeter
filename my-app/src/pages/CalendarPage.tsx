import {
    Plus,
    Filter,
    Image as ImageIcon,
    BarChart3,
    Link as LinkIcon,
    ListOrdered,
    Flame,
    Smile,
    BookOpen,
    MessageSquare,
    Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface CalendarPost {
    time: string;
    text: string;
    badge?: string;
    icon: React.ReactNode;
    published: boolean;
    hasImage?: boolean;
    imageUrl?: string;
    isLive?: boolean;
    likes?: number;
}

interface CalendarDay {
    label: string;
    postCount: number;
    isToday?: boolean;
    opacity?: string;
    posts: CalendarPost[];
}

const calendarData: CalendarDay[] = [
    {
        label: "Mon 23",
        postCount: 2,
        posts: [
            {
                time: "09:00 AM",
                badge: "High Potential",
                text: "Strategy is not about being different. It's about being better at the things that matter to your customers...",
                icon: <ImageIcon className="size-4" />,
                published: true,
            },
            {
                time: "04:30 PM",
                text: "Most founders wait too long to ship. If you're not embarrassed by your v1, you launched too late.",
                icon: <MessageSquare className="size-4" />,
                published: true,
            },
        ],
    },
    {
        label: "Tue 24",
        postCount: 1,
        posts: [
            {
                time: "11:00 AM",
                badge: "High Potential",
                text: "We just analyzed 500+ landing pages. The conversion killers?",
                icon: <LinkIcon className="size-4" />,
                published: true,
                hasImage: true,
            },
        ],
    },
    {
        label: "Wed 25",
        postCount: 1,
        isToday: true,
        posts: [
            {
                time: "",
                text: '"Building in public is the only way to build a community that actually gives a damn."',
                icon: <Zap className="size-3.5 text-primary" />,
                published: false,
                isLive: true,
                likes: 124,
            },
        ],
    },
    {
        label: "Thu 26",
        postCount: 1,
        opacity: "opacity-75",
        posts: [
            {
                time: "10:00 AM",
                text: "Thread: How we scaled to $100k MRR with zero ad spend. 🧵",
                icon: <ListOrdered className="size-4" />,
                published: false,
            },
        ],
    },
    {
        label: "Fri 27",
        postCount: 2,
        opacity: "opacity-75",
        posts: [
            {
                time: "01:00 PM",
                badge: "Viral Predict",
                text: "Unpopular opinion: Your tech stack doesn't matter. Your distribution does.",
                icon: <Flame className="size-4" />,
                published: false,
            },
            {
                time: "08:00 PM",
                text: "Weekend vibes...",
                icon: <Smile className="size-4" />,
                published: false,
            },
        ],
    },
    {
        label: "Sat 28",
        postCount: 0,
        opacity: "opacity-50",
        posts: [],
    },
    {
        label: "Sun 29",
        postCount: 1,
        opacity: "opacity-50",
        posts: [
            {
                time: "10:00 PM",
                text: "Mental models for the week ahead...",
                icon: <BookOpen className="size-4" />,
                published: false,
            },
        ],
    },
];

export default function CalendarPage() {
    return (
        <main className="flex-1 overflow-y-auto bg-[#080a0b]">
            <div className="max-w-[1400px] mx-auto p-6 lg:p-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-slate-400 text-sm font-medium">
                            <span>Workspace</span>
                            <span className="text-[10px]">›</span>
                            <span>Content Strategy</span>
                        </div>
                        <h1 className="text-4xl font-black text-white tracking-tight">Content Calendar</h1>
                        <p className="text-slate-400">Weekly View: October 23 – October 29, 2023</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex bg-slate-800 p-1 rounded-lg border border-slate-700">
                            <button className="px-4 py-1.5 text-xs font-bold rounded-md bg-slate-700 text-white">
                                Week
                            </button>
                            <button className="px-4 py-1.5 text-xs font-medium rounded-md text-slate-500 hover:text-white">
                                Month
                            </button>
                        </div>
                        <Button variant="outline" className="gap-2">
                            <Filter className="size-4" />
                            Filter
                        </Button>
                    </div>
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
                    {calendarData.map((day) => (
                        <div key={day.label} className={`space-y-4 ${day.opacity || ""}`}>
                            <div className="flex items-center justify-between px-2">
                                <h3 className={`text-sm font-bold ${day.isToday ? "text-primary" : "text-white"}`}>
                                    {day.label}
                                </h3>
                                <span className={`text-[10px] font-bold uppercase ${day.isToday ? "text-primary" : "text-slate-400"}`}>
                                    {day.isToday ? "Today" : `${day.postCount} Post${day.postCount !== 1 ? "s" : ""}`}
                                </span>
                            </div>
                            {day.posts.map((post, i) => (
                                <div
                                    key={i}
                                    className={
                                        post.isLive
                                            ? "bg-primary/5 border-2 border-primary/30 p-4 rounded-xl relative overflow-hidden"
                                            : "bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 hover:border-primary/50 transition-all cursor-pointer"
                                    }
                                >
                                    {post.isLive && (
                                        <div className="absolute top-0 right-0 p-1">
                                            <Zap className="size-3.5 text-primary" />
                                        </div>
                                    )}
                                    {post.isLive ? (
                                        <>
                                            <p className="text-[10px] font-bold text-primary uppercase mb-2">Live Now</p>
                                            <p className="text-sm text-white font-medium italic">{post.text}</p>
                                            <div className="mt-4 flex items-center justify-between">
                                                <div className="flex -space-x-2">
                                                    <div className="size-5 rounded-full bg-slate-300 border border-background-dark" />
                                                    <div className="size-5 rounded-full bg-slate-400 border border-background-dark" />
                                                    <div className="size-5 rounded-full bg-slate-500 border border-background-dark" />
                                                </div>
                                                <span className="text-[10px] font-bold text-primary">{post.likes} Likes</span>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="flex justify-between items-start mb-3">
                                                <span className="text-[10px] font-bold text-slate-400 uppercase">{post.time}</span>
                                                {post.badge && (
                                                    <span className="bg-primary/10 text-primary text-[9px] font-black px-2 py-0.5 rounded-full uppercase">
                                                        {post.badge}
                                                    </span>
                                                )}
                                            </div>
                                            {post.hasImage && (
                                                <div className="w-full h-24 bg-slate-700 rounded-lg mb-3 overflow-hidden flex items-center justify-center">
                                                    <BarChart3 className="size-8 text-slate-500" />
                                                </div>
                                            )}
                                            <p className="text-sm text-slate-300 line-clamp-3 leading-relaxed">{post.text}</p>
                                            <div className="mt-4 flex items-center gap-3 text-slate-400">
                                                {post.icon}
                                                <div
                                                    className={`ml-auto size-2 rounded-full ${post.published ? "bg-green-500" : "bg-slate-600"}`}
                                                />
                                            </div>
                                        </>
                                    )}
                                </div>
                            ))}
                            {(day.postCount === 0 || day.isToday || day.label === "Tue 24") && (
                                <button className="w-full py-4 border-2 border-dashed border-slate-800 rounded-xl text-slate-400 hover:text-primary hover:border-primary/40 transition-all flex flex-col items-center gap-1">
                                    <Plus className="size-5" />
                                    <span className="text-[10px] font-bold uppercase">Schedule</span>
                                </button>
                            )}
                        </div>
                    ))}
                </div>

                {/* Footer Stats */}
                <div className="mt-12 pt-8 border-t border-slate-800 flex flex-wrap items-center justify-between gap-6">
                    <div className="flex items-center gap-8">
                        <div className="flex items-center gap-2">
                            <div className="size-3 rounded-full bg-green-500" />
                            <span className="text-xs font-medium text-slate-500">Published</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="size-3 rounded-full bg-slate-400" />
                            <span className="text-xs font-medium text-slate-500">Scheduled</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="size-3 rounded-full bg-primary" />
                            <span className="text-xs font-medium text-slate-500">Live</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 bg-slate-800 px-6 py-3 rounded-xl border border-slate-700">
                        <div className="text-center px-4 border-r border-slate-700">
                            <p className="text-xs font-bold text-slate-400 uppercase">Total Tweets</p>
                            <p className="text-xl font-black text-white">12</p>
                        </div>
                        <div className="text-center px-4 border-r border-slate-700">
                            <p className="text-xs font-bold text-slate-400 uppercase">Est. Reach</p>
                            <p className="text-xl font-black text-primary">45.2k</p>
                        </div>
                        <div className="text-center px-4">
                            <p className="text-xs font-bold text-slate-400 uppercase">Growth Score</p>
                            <p className="text-xl font-black text-white">94%</p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

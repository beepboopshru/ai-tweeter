import { useState } from "react";
import {
    Smile,
    Terminal,
    TrendingUp,
    Brain,
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

interface VoiceTone {
    id: string;
    icon: React.ReactNode;
    iconBg: string;
    name: string;
    description: string;
    enabled: boolean;
}

const initialTones: VoiceTone[] = [
    {
        id: "vulnerable",
        icon: <Smile className="size-5" />,
        iconBg: "bg-blue-500/10 text-blue-500",
        name: "Vulnerable",
        description: "Share failures and personal lessons.",
        enabled: true,
    },
    {
        id: "technical",
        icon: <Terminal className="size-5" />,
        iconBg: "bg-purple-500/10 text-purple-500",
        name: "Technical",
        description: "Deep dives into architecture and code.",
        enabled: true,
    },
    {
        id: "aggressive",
        icon: <TrendingUp className="size-5" />,
        iconBg: "bg-orange-500/10 text-orange-500",
        name: "Aggressive",
        description: "High-conviction market takes and bold claims.",
        enabled: false,
    },
    {
        id: "visionary",
        icon: <Brain className="size-5" />,
        iconBg: "bg-emerald-500/10 text-emerald-500",
        name: "Visionary",
        description: "Futuristic outlooks and industry shifts.",
        enabled: false,
    },
];

export default function VoiceSettingsPage() {
    const [tones, setTones] = useState(initialTones);
    const [readingLevel, setReadingLevel] = useState("University (Advanced)");
    const [frequency, setFrequency] = useState("Medium (Balanced)");
    const [instructions, setInstructions] = useState("");

    const activeCount = tones.filter((t) => t.enabled).length;

    const toggleTone = (id: string) => {
        setTones((prev) =>
            prev.map((t) => (t.id === id ? { ...t, enabled: !t.enabled } : t))
        );
    };

    return (
        <main className="flex-1 overflow-y-auto bg-[#080a0b]">
            {/* Header */}
            <header className="sticky top-0 z-10 flex items-center justify-between px-8 py-4 bg-background-dark/80 backdrop-blur-md border-b border-slate-800">
                <div>
                    <h2 className="text-xl font-bold">Voice Configuration</h2>
                    <p className="text-sm text-slate-500">Tailor your AI's writing style and personality.</p>
                </div>
                <div className="flex gap-4">
                    <Button variant="ghost" size="default">
                        Discard Changes
                    </Button>
                    <Button>Save Identity</Button>
                </div>
            </header>

            <div className="max-w-5xl mx-auto p-8 space-y-8">
                {/* Voice Tones */}
                <section>
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold">Voice Tones</h3>
                        <span className="text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">
                            {activeCount} Active
                        </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {tones.map((tone) => (
                            <div
                                key={tone.id}
                                className={`glass-card p-6 rounded-xl flex items-center justify-between ${!tone.enabled ? "opacity-60" : ""
                                    }`}
                            >
                                <div className="flex gap-4 items-center">
                                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${tone.iconBg}`}>
                                        {tone.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-100">{tone.name}</h4>
                                        <p className="text-sm text-slate-500">{tone.description}</p>
                                    </div>
                                </div>
                                <Switch
                                    checked={tone.enabled}
                                    onCheckedChange={() => toggleTone(tone.id)}
                                />
                            </div>
                        ))}
                    </div>
                </section>

                {/* Connected Platforms */}
                <section>
                    <h3 className="text-lg font-bold mb-6">Connected Platforms</h3>
                    <div className="glass-card p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 border-primary/20 bg-primary/5">
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 rounded-2xl bg-slate-900 flex items-center justify-center border border-slate-800">
                                <svg className="w-8 h-8 text-white fill-current" viewBox="0 0 24 24">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="text-xl font-bold">X / Twitter API</h4>
                                <p className="text-slate-400">Syncing your past 1,000 tweets for style analysis.</p>
                                <div className="flex items-center gap-2 mt-2">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                    <span className="text-xs font-medium text-emerald-500">API Connection Active</span>
                                </div>
                            </div>
                        </div>
                        <Button variant="outline" className="border-slate-700 hover:bg-slate-800">
                            Re-sync Account
                        </Button>
                    </div>
                </section>

                {/* Writing Preferences + Voice Strength */}
                <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-6">
                        <h3 className="text-lg font-bold">Writing Preferences</h3>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-400">Custom Writing Instructions</label>
                                <textarea
                                    value={instructions}
                                    onChange={(e) => setInstructions(e.target.value)}
                                    className="w-full bg-slate-900/50 border border-slate-800 rounded-xl p-4 text-sm h-32 focus:ring-primary focus:border-primary outline-none text-slate-200 placeholder:text-slate-600 resize-y"
                                    placeholder="e.g. Avoid using emojis, never use hashtags, always start with a hook..."
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-400">Reading Level</label>
                                    <select
                                        value={readingLevel}
                                        onChange={(e) => setReadingLevel(e.target.value)}
                                        className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-2 text-sm focus:ring-primary outline-none text-slate-200"
                                    >
                                        <option>8th Grade (Simpler)</option>
                                        <option>University (Advanced)</option>
                                        <option>Expert (Complex)</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-400">Frequency of "I"</label>
                                    <select
                                        value={frequency}
                                        onChange={(e) => setFrequency(e.target.value)}
                                        className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-2 text-sm focus:ring-primary outline-none text-slate-200"
                                    >
                                        <option>Low (Objective)</option>
                                        <option>Medium (Balanced)</option>
                                        <option>High (Personal)</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Voice Strength */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-bold">Voice Strength</h3>
                        <div className="glass-card p-6 rounded-2xl flex flex-col items-center text-center">
                            <div className="relative w-32 h-32 flex items-center justify-center">
                                <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
                                    <circle
                                        className="text-slate-800"
                                        cx="64"
                                        cy="64"
                                        fill="transparent"
                                        r="58"
                                        stroke="currentColor"
                                        strokeWidth="8"
                                    />
                                    <circle
                                        className="text-primary"
                                        cx="64"
                                        cy="64"
                                        fill="transparent"
                                        r="58"
                                        stroke="currentColor"
                                        strokeDasharray="364.4"
                                        strokeDashoffset="40"
                                        strokeWidth="8"
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <span className="absolute text-2xl font-black">88%</span>
                            </div>
                            <p className="mt-4 text-sm font-bold">Identity Match</p>
                            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                                Your AI draft consistency is exceptionally high based on recent posts.
                            </p>
                            <button className="mt-6 w-full py-2 bg-slate-800 rounded-lg text-xs font-bold hover:opacity-80 transition-opacity">
                                View Style Report
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}

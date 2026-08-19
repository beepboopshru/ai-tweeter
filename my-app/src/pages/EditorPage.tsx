import { useState } from "react";
import {
    Sparkles,
    Mic,
    Paperclip,
    Image,
    Copy,
    Wand2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface Variation {
    id: string;
    label: string;
    text: string;
    chars: number;
    max: number;
}

const defaultVariations: Variation[] = [
    {
        id: "hook",
        label: "The Hook",
        text: '"Most founders spend 100+ hours on product but 0 hours on their distribution story. This is why you\'re building in silence. 🧵"',
        chars: 124,
        max: 280,
    },
    {
        id: "thread",
        label: "The Thread",
        text: "\"The hardest part of SaaS isn't the code. It's the 3 C's:\n1. Consistency\n2. Community\n3. Conversion\n\nHere's the framework I used to scale...\"",
        chars: 182,
        max: 280,
    },
    {
        id: "contrarian",
        label: "The Contrarian Take",
        text: '"Stop building MVPs. Start building Minimum Viable Belief. People don\'t buy features, they buy into the mission you represent. Your tech is secondary."',
        chars: 210,
        max: 280,
    },
];

function getProgressColor(ratio: number) {
    if (ratio > 0.7) return "bg-orange-400";
    return "bg-primary";
}

export default function EditorPage() {
    const [rawInput, setRawInput] = useState("");
    const [variations] = useState<Variation[]>(defaultVariations);

    return (
        <main className="flex-1 overflow-y-auto bg-[#080a0b]">
            <div className="max-w-6xl mx-auto w-full px-4 py-6 space-y-8">
                {/* Raw Input Section */}
                <section className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <Sparkles className="size-5 text-primary" />
                            Raw Input
                        </h2>
                        <span className="text-xs text-slate-400 font-medium bg-slate-800 px-2 py-1 rounded">
                            Autosaving...
                        </span>
                    </div>
                    <div className="group relative flex flex-col w-full rounded-xl border border-slate-800 bg-slate-900/50 focus-within:border-primary/50 transition-all shadow-sm">
                        <div className="flex items-start p-4 gap-4">
                            <div className="bg-primary/10 rounded-full p-2">
                                <Sparkles className="size-5 text-primary" />
                            </div>
                            <textarea
                                value={rawInput}
                                onChange={(e) => setRawInput(e.target.value)}
                                className="w-full min-h-[160px] bg-transparent border-none focus:ring-0 focus:outline-none text-slate-200 placeholder:text-slate-600 resize-none text-lg leading-relaxed"
                                placeholder="Paste your raw thoughts, brainstorm points, or start voice-to-text for your next viral thread..."
                            />
                        </div>
                        <div className="flex items-center justify-between p-3 border-t border-slate-800 bg-slate-900/30 rounded-b-xl">
                            <div className="flex items-center gap-1">
                                <button className="p-2 text-slate-400 hover:text-primary transition-colors" title="Voice to Text">
                                    <Mic className="size-5" />
                                </button>
                                <button className="p-2 text-slate-400 hover:text-primary transition-colors" title="Attach Files">
                                    <Paperclip className="size-5" />
                                </button>
                                <button className="p-2 text-slate-400 hover:text-primary transition-colors" title="Add Image">
                                    <Image className="size-5" />
                                </button>
                            </div>
                            <Button className="gap-2 shadow-lg shadow-primary/20">
                                <Wand2 className="size-4" />
                                Generate Variations
                            </Button>
                        </div>
                    </div>
                </section>

                {/* AI-Generated Variations */}
                <section className="space-y-6">
                    <div className="flex items-center gap-3">
                        <h2 className="text-xl font-bold text-white">AI-Generated Variations</h2>
                        <div className="h-px flex-1 bg-slate-800" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {variations.map((v) => {
                            const ratio = v.chars / v.max;
                            return (
                                <div
                                    key={v.id}
                                    className="glass-card rounded-xl p-5 flex flex-col gap-4 group hover:border-primary/40 transition-all"
                                >
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs font-bold uppercase tracking-wider text-primary">
                                            {v.label}
                                        </span>
                                        <Copy className="size-4 text-slate-400 group-hover:text-primary transition-colors cursor-pointer" />
                                    </div>
                                    <p className="text-slate-200 text-sm leading-relaxed whitespace-pre-line">
                                        {v.text}
                                    </p>
                                    <div className="mt-auto space-y-2">
                                        <div className="flex justify-between text-[10px] text-slate-500 uppercase font-bold">
                                            <span>Characters</span>
                                            <span>
                                                {v.chars} / {v.max}
                                            </span>
                                        </div>
                                        <Progress
                                            value={v.chars}
                                            max={v.max}
                                            indicatorClassName={getProgressColor(ratio)}
                                        />
                                        <div className="flex justify-end pt-2">
                                            <button className="text-primary/80 hover:text-primary text-xs font-bold flex items-center gap-1">
                                                <Wand2 className="size-3.5" />
                                                Rewrite AI
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* Action Bar */}
                <div className="flex items-center justify-between p-4 border border-primary/20 bg-primary/5 rounded-xl">
                    <div className="flex items-center gap-4">
                        <div className="flex -space-x-2">
                            <div className="size-8 rounded-full border-2 border-background-dark bg-slate-700" />
                            <div className="size-8 rounded-full border-2 border-background-dark bg-slate-600" />
                        </div>
                        <p className="text-xs text-slate-400">Collaboration active</p>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="outline" className="font-bold">
                            Save to Drafts
                        </Button>
                        <Button className="shadow-lg shadow-primary/20">Schedule Post</Button>
                    </div>
                </div>
            </div>
        </main>
    );
}

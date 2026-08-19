import { action } from "./_generated/server";
import { v } from "convex/values";

export const generateVariations = action({
    args: { rawInput: v.string() },
    handler: async (_ctx, args) => {
        // Placeholder AI generation — returns mock variations
        // In production, this would call an LLM API (OpenAI, Anthropic, etc.)
        const input = args.rawInput.trim();
        if (!input) {
            return [];
        }

        return [
            {
                label: "The Hook",
                text: `"${input.slice(0, 80)}..." — a bold opener that grabs attention in the first 3 seconds. 🧵`,
                chars: Math.min(input.length + 40, 280),
            },
            {
                label: "The Thread",
                text: `Here's the breakdown:\n1. ${input.slice(0, 40)}...\n2. The data backs this up\n3. What most founders miss\n\nThread 🧵`,
                chars: Math.min(input.length + 80, 280),
            },
            {
                label: "The Contrarian Take",
                text: `Unpopular opinion: ${input.slice(0, 60)}... Most people get this wrong. Here's why the opposite is true.`,
                chars: Math.min(input.length + 60, 280),
            },
        ];
    },
});

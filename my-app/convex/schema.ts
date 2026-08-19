import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    ideas: defineTable({
        title: v.string(),
        body: v.string(),
        category: v.string(),
        estimatedReach: v.optional(v.string()),
        bestTime: v.optional(v.string()),
        updatedAt: v.number(),
    }),

    drafts: defineTable({
        rawInput: v.string(),
        variations: v.array(
            v.object({
                label: v.string(),
                text: v.string(),
                chars: v.number(),
            })
        ),
        status: v.union(v.literal("draft"), v.literal("scheduled"), v.literal("published")),
        createdAt: v.number(),
    }),

    scheduledPosts: defineTable({
        content: v.string(),
        scheduledFor: v.number(),
        status: v.union(v.literal("scheduled"), v.literal("published"), v.literal("live")),
        category: v.optional(v.string()),
        badge: v.optional(v.string()),
    }),

    voiceSettings: defineTable({
        tones: v.array(
            v.object({
                id: v.string(),
                name: v.string(),
                enabled: v.boolean(),
            })
        ),
        readingLevel: v.string(),
        frequencyOfI: v.string(),
        customInstructions: v.string(),
        identityMatch: v.number(),
    }),
});

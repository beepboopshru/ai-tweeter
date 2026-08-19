import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
    handler: async (ctx) => {
        return await ctx.db.query("drafts").order("desc").collect();
    },
});

export const create = mutation({
    args: {
        rawInput: v.string(),
        variations: v.array(
            v.object({
                label: v.string(),
                text: v.string(),
                chars: v.number(),
            })
        ),
    },
    handler: async (ctx, args) => {
        return await ctx.db.insert("drafts", {
            ...args,
            status: "draft",
            createdAt: Date.now(),
        });
    },
});

export const updateStatus = mutation({
    args: {
        id: v.id("drafts"),
        status: v.union(v.literal("draft"), v.literal("scheduled"), v.literal("published")),
    },
    handler: async (ctx, args) => {
        await ctx.db.patch(args.id, { status: args.status });
    },
});

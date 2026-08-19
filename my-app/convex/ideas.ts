import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
    args: { category: v.optional(v.string()) },
    handler: async (ctx, args) => {
        if (args.category && args.category !== "All Ideas") {
            return await ctx.db
                .query("ideas")
                .filter((q) => q.eq(q.field("category"), args.category))
                .order("desc")
                .collect();
        }
        return await ctx.db.query("ideas").order("desc").collect();
    },
});

export const create = mutation({
    args: {
        title: v.string(),
        body: v.string(),
        category: v.string(),
        estimatedReach: v.optional(v.string()),
        bestTime: v.optional(v.string()),
    },
    handler: async (ctx, args) => {
        return await ctx.db.insert("ideas", {
            ...args,
            updatedAt: Date.now(),
        });
    },
});

export const update = mutation({
    args: {
        id: v.id("ideas"),
        title: v.optional(v.string()),
        body: v.optional(v.string()),
        category: v.optional(v.string()),
    },
    handler: async (ctx, args) => {
        const { id, ...fields } = args;
        await ctx.db.patch(id, { ...fields, updatedAt: Date.now() });
    },
});

export const remove = mutation({
    args: { id: v.id("ideas") },
    handler: async (ctx, args) => {
        await ctx.db.delete(args.id);
    },
});

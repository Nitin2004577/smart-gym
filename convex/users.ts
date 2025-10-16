import {mutation } from "./_generated/server";
import { v } from "convex/values";

export const syncUser = mutation ({
    args: {
        name: v.string(),
        email: v.string(),
        image: v.optional(v.string()),
        clerkId: v.string()

    },
    handler: async  (ctx, args) => {
        await ctx.db.insert("users",args)
    }
})
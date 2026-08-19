import * as React from "react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const badgeVariants = cva(
    "inline-flex items-center rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide",
    {
        variants: {
            variant: {
                default: "bg-primary/10 text-primary",
                purple: "bg-purple-500/10 text-purple-400",
                orange: "bg-orange-500/10 text-orange-400",
                green: "bg-emerald-500/10 text-emerald-400",
                muted: "bg-slate-800 text-slate-400",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    }
);

export interface BadgeProps
    extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> { }

function Badge({ className, variant, ...props }: BadgeProps) {
    return (
        <span className={cn(badgeVariants({ variant }), className)} {...props} />
    );
}

export { Badge, badgeVariants };

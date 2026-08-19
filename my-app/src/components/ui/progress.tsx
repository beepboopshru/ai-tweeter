import * as React from "react";
import { cn } from "@/lib/utils";

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
    value: number;
    max?: number;
    indicatorClassName?: string;
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
    ({ className, value, max = 100, indicatorClassName, ...props }, ref) => {
        const percentage = Math.min((value / max) * 100, 100);
        return (
            <div
                ref={ref}
                className={cn(
                    "w-full bg-slate-800 h-1.5 rounded-full overflow-hidden",
                    className
                )}
                {...props}
            >
                <div
                    className={cn("h-full rounded-full transition-all", indicatorClassName || "bg-primary")}
                    style={{ width: `${percentage}%` }}
                />
            </div>
        );
    }
);
Progress.displayName = "Progress";

export { Progress };

"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-body text-label-caps transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed",
          variant === "primary" &&
            "bg-(--color-primary) text-(--color-on-primary) hover:opacity-90",
          variant === "secondary" &&
            "border border-(--color-primary) text-(--color-primary) hover:bg-(--color-surface-container-low)",
          variant === "ghost" &&
            "text-(--color-primary) hover:opacity-60",
          size === "sm" && "px-6 py-3",
          size === "md" && "px-10 py-4",
          size === "lg" && "px-12 py-5",
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "./utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive:
          "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline:
          "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

/**
 * Colour options from the Figma "Badge (consolidated)" set (Type = Badge color):
 * light fill (-50), 700 text and 200 border, from the --utility-* tokens.
 * When `color` is set it replaces `variant`; when it is not set nothing changes.
 */
const badgeColors = {
  gray: "bg-[var(--utility-gray-50)] text-[var(--utility-gray-700)] border-[var(--utility-gray-200)]",
  brand: "bg-[var(--utility-brand-50)] text-[var(--utility-brand-700)] border-[var(--utility-brand-200)]",
  error: "bg-[var(--utility-error-50)] text-[var(--utility-error-700)] border-[var(--utility-error-200)]",
  warning: "bg-[var(--utility-warning-50)] text-[var(--utility-warning-700)] border-[var(--utility-warning-200)]",
  success: "bg-[var(--utility-success-50)] text-[var(--utility-success-700)] border-[var(--utility-success-200)]",
  "blue-light": "bg-[var(--utility-blue-light-50)] text-[var(--utility-blue-light-700)] border-[var(--utility-blue-light-200)]",
  blue: "bg-[var(--utility-blue-50)] text-[var(--utility-blue-700)] border-[var(--utility-blue-200)]",
  indigo: "bg-[var(--utility-indigo-50)] text-[var(--utility-indigo-700)] border-[var(--utility-indigo-200)]",
  purple: "bg-[var(--utility-purple-50)] text-[var(--utility-purple-700)] border-[var(--utility-purple-200)]",
  pink: "bg-[var(--utility-pink-50)] text-[var(--utility-pink-700)] border-[var(--utility-pink-200)]",
  orange: "bg-[var(--utility-orange-50)] text-[var(--utility-orange-700)] border-[var(--utility-orange-200)]",
  "gray-blue": "bg-[var(--utility-gray-blue-50)] text-[var(--utility-gray-blue-700)] border-[var(--utility-gray-blue-200)]",
  // Figma Type = Badge modern, Color = Gray: white fill, 1px --border-primary border, gray-700 text.
  "gray-modern": "bg-white text-[var(--utility-gray-700)] border-[var(--border-primary)]",
} as const;

type BadgeColor = keyof typeof badgeColors;

function Badge({
  className,
  variant,
  color,
  asChild = false,
  ...props
}: Omit<React.ComponentProps<"span">, "color"> &
  VariantProps<typeof badgeVariants> & {
    asChild?: boolean;
    color?: BadgeColor;
  }) {
  const Comp = asChild ? Slot : "span";

  return (
    <Comp
      data-slot="badge"
      className={cn(
        badgeVariants({ variant: color ? null : variant }),
        color && badgeColors[color],
        className,
      )}
      {...props}
    />
  );
}

export { Badge, badgeVariants, badgeColors };
export type { BadgeColor };

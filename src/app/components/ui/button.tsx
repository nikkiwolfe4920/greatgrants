import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";

import { cn } from "./utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive disabled:bg-[var(--gray-100)] disabled:border disabled:border-[color:var(--gray-200)] disabled:text-[color:var(--gray-400)] disabled:shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05)]",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline:
          "border bg-background text-foreground hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
        // Figma "Buttons/Button (Intent)" hierarchies. Their colours come from the
        // compoundVariants below (one set per intent). Figma "Secondary" is the
        // existing `outline`, so it has no second name here.
        primary: "rounded-lg shadow-xs",
        tertiary: "rounded-lg",
        "link-color": "rounded-lg",
        "link-gray": "rounded-lg",
      },
      intent: {
        default: "",
        destructive: "",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9 rounded-md",
        // Size mapping to Figma (Buttons/Button (Intent)); see DESIGN_SYSTEM_CHECKLIST.md:
        //   Figma sm 36px = code `default` (36px; horizontal padding differs: 16 vs 12)
        //   Figma md 40px = code `md` (same height as the older `lg`)
        //   Figma xl 48px = code `xl`
        //   Figma lg 44px = no code size yet (add one when a screen needs it)
        //   code `sm` (32px) and `lg` (40px) are kept as is and have no Figma equivalent.
        md: "h-10 px-3.5 py-2.5 gap-1 has-[>svg]:px-3.5",
        xl: "h-12 px-[18px] py-3 gap-1.5 text-base has-[>svg]:px-[18px]",
      },
    },
    compoundVariants: [
      // Primary
      { variant: "primary", intent: "default", class: "bg-[var(--bg-brand-solid)] text-white hover:bg-[var(--bg-brand-solid-hover)]" },
      { variant: "primary", intent: "destructive", class: "bg-[var(--bg-error-solid)] text-white hover:bg-[var(--bg-error-solid-hover)]" },
      // Secondary is `outline`; these add the destructive intent to it
      { variant: "outline", intent: "destructive", class: "border-[var(--border-error-subtle)] text-[var(--text-error-primary)] hover:bg-[var(--bg-error-primary)] hover:text-[var(--text-error-primary-hover)]" },
      // Tertiary
      { variant: "tertiary", intent: "default", class: "text-[var(--text-tertiary)] hover:bg-[var(--bg-primary-hover)] hover:text-[var(--text-tertiary-hover)]" },
      { variant: "tertiary", intent: "destructive", class: "text-[var(--text-error-primary)] hover:bg-[var(--bg-error-primary)] hover:text-[var(--text-error-primary-hover)]" },
      // Link
      { variant: "link-color", intent: "default", class: "text-[var(--text-brand-secondary)] hover:text-[var(--text-brand-secondary-hover)]" },
      { variant: "link-color", intent: "destructive", class: "text-[var(--text-error-primary)] hover:text-[var(--text-error-primary-hover)]" },
      { variant: "link-gray", intent: "default", class: "text-[var(--text-tertiary)] hover:text-[var(--text-tertiary-hover)]" },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
      intent: "default",
    },
  },
);

const Button = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> &
    VariantProps<typeof buttonVariants> & {
      asChild?: boolean;
      /**
       * Figma "State=Loading". Shows a spinner in place of the content (the button keeps
       * its width), sets aria-busy and blocks clicks, but keeps the normal colours (the
       * `disabled` attribute would grey it out). With `asChild` only aria-busy and the
       * click guard apply, because a Slot needs a single child.
       */
      loading?: boolean;
    }
>(
  (
    { className, variant, size, intent, asChild = false, loading = false, onClick, children, ...props },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        data-slot="button"
        data-loading={loading ? "true" : undefined}
        aria-busy={loading || undefined}
        className={cn(
          buttonVariants({ variant, size, intent, className }),
          loading && "relative pointer-events-none",
        )}
        ref={ref}
        onClick={
          loading
            ? (event: React.MouseEvent<HTMLButtonElement>) => event.preventDefault()
            : onClick
        }
        {...props}
      >
        {loading && !asChild ? (
          <>
            <span className="invisible inline-flex items-center gap-[inherit]">{children}</span>
            <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
              <Loader2 className="size-4 animate-spin" />
            </span>
          </>
        ) : (
          children
        )}
      </Comp>
    );
  },
);

Button.displayName = "Button";

export { Button, buttonVariants };
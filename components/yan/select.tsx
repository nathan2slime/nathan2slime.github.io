"use client";

import { Select as SelectPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/lib/utils";
import {
  type BurstOptions,
  type FxPoint,
  fly,
  prefersReducedMotion,
  type YanIntensity,
} from "~/lib/yan-fx";

type SelectFx = {
  intensity: YanIntensity;
  setTrigger: (el: HTMLButtonElement | null) => void;
  setPicked: (point: FxPoint) => void;
};

const SelectFxContext = React.createContext<SelectFx | null>(null);

/** The intensity a menu resolved for itself, so its items match it and not the root's. */
const MenuIntensity = React.createContext<YanIntensity | null>(null);

type SelectProps = React.ComponentProps<typeof SelectPrimitive.Root> & {
  /**
   * How much moe. `"kawaii"`: the menu pops open, a gummy highlight stretches
   * from option to option, and the one you pick sends a heart flying back to
   * the trigger, which wobbles as it lands. `"subtle"`: the menu fades and the
   * highlight slides. `"off"`: it just appears, with a flat highlight.
   */
  intensity?: YanIntensity;
  /** Fine-tune the burst fired when the heart lands on the trigger (kawaii only). */
  fx?: BurstOptions;
};

function Select({
  intensity = "kawaii",
  fx: arrive,
  onValueChange,
  ...props
}: SelectProps) {
  const trigger = React.useRef<HTMLButtonElement>(null);
  const picked = React.useRef<FxPoint | null>(null);
  const fx = React.useMemo<SelectFx>(
    () => ({
      intensity,
      setTrigger: (el) => {
        trigger.current = el;
      },
      setPicked: (point) => {
        picked.current = point;
      },
    }),
    [intensity],
  );

  return (
    <SelectFxContext.Provider value={fx}>
      <SelectPrimitive.Root
        data-slot="select"
        onValueChange={(value) => {
          onValueChange?.(value);
          const from = picked.current;
          const to = trigger.current;
          picked.current = null;
          if (intensity !== "kawaii" || !from || !to || prefersReducedMotion())
            return;
          const r = to.getBoundingClientRect();
          fly(
            from,
            { x: r.left + 22, y: r.top + r.height / 2 },
            {
              color: "--yan-fx-3",
              arrive,
              onArrive: () =>
                to.animate(
                  [
                    { scale: "1 1" },
                    { scale: "1.06 0.88", offset: 0.25 },
                    { scale: "0.97 1.07", offset: 0.55 },
                    { scale: "1 1" },
                  ],
                  { duration: 420, easing: "ease-out" },
                ),
            },
          );
        }}
        {...props}
      />
    </SelectFxContext.Provider>
  );
}

function SelectGroup(
  props: React.ComponentProps<typeof SelectPrimitive.Group>,
) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />;
}

function SelectValue(
  props: React.ComponentProps<typeof SelectPrimitive.Value>,
) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />;
}

function SelectTrigger({
  className,
  children,
  ref,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger>) {
  const fx = React.useContext(SelectFxContext);
  const lively = fx?.intensity !== "off";
  return (
    <SelectPrimitive.Trigger
      ref={(el) => {
        fx?.setTrigger(el);
        if (typeof ref === "function") ref(el);
        else if (ref) ref.current = el;
      }}
      data-slot="select-trigger"
      className={cn(
        "group/select flex h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-full border-2 border-yan-border bg-yan-card text-yan-ink pr-1.5 pl-4 text-sm font-extrabold whitespace-nowrap outline-none",
        "[--edge:var(--yan-mint-edge)] shadow-[0_4px_0_0_var(--edge)] focus-visible:ring-4 focus-visible:ring-yan-ring/50",
        lively &&
          "transition-[translate,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[0_6px_0_0_var(--edge)] motion-reduce:transition-none",
        "data-[state=open]:translate-y-[3px] data-[state=open]:shadow-[0_1px_0_0_var(--edge)]",
        "data-[placeholder]:font-bold data-[placeholder]:text-yan-muted-foreground/70",
        "disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-yan-coral aria-invalid:[--edge:var(--yan-coral-edge)]",
        "*:data-[slot=select-value]:flex *:data-[slot=select-value]:min-w-0 *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 *:data-[slot=select-value]:truncate",
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        data-slot="select-icon"
        className="yan-candy relative grid size-7 shrink-0 place-items-center rounded-full text-yan-mint-foreground [--yan-depth:2px]"
      >
        <svg
          viewBox="0 0 16 16"
          className={cn(
            "size-3.5 group-data-[state=open]/select:rotate-180",
            lively &&
              "transition-[rotate] duration-300 ease-[cubic-bezier(.34,1.7,.5,1)] motion-reduce:transition-none",
          )}
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3.5 6 8 10.5 12.5 6"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

function SelectGlide({ intensity }: { intensity: YanIntensity }) {
  const ref = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    const pill = ref.current;
    const menu = pill?.parentElement;
    if (!pill || !menu) return;
    let prev: number | null = null;

    const place = () => {
      const item = menu.querySelector<HTMLElement>("[data-highlighted]");
      if (!item) {
        pill.style.opacity = "0";
        prev = null;
        return;
      }
      const top = item.offsetTop + 1;
      const bottom = menu.clientHeight - item.offsetTop - item.offsetHeight + 4;
      if (prev === null || prefersReducedMotion())
        pill.style.transition = "none";
      else if (intensity === "subtle")
        pill.style.transition = "top 0.15s ease-out, bottom 0.15s ease-out";
      else {
        const lead = "0.14s cubic-bezier(.3,.9,.3,1)";
        const trail = "0.3s cubic-bezier(.34,1.6,.5,1) 0.04s";
        pill.style.transition =
          top > prev
            ? `bottom ${lead}, top ${trail}`
            : `top ${lead}, bottom ${trail}`;
      }
      prev = top;
      pill.style.top = `${top}px`;
      pill.style.bottom = `${bottom}px`;
      pill.style.opacity = "1";
    };

    place();
    const mo = new MutationObserver(place);
    mo.observe(menu, {
      attributes: true,
      attributeFilter: ["data-highlighted"],
      subtree: true,
    });
    return () => mo.disconnect();
  }, [intensity]);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="select-candy"
      className="yan-candy pointer-events-none absolute inset-x-1.5 -z-10 rounded-[1.75rem] opacity-0 [--yan-depth:3px]"
    />
  );
}

const scrollButton =
  "flex h-7 shrink-0 cursor-default items-center justify-center text-yan-ring";

const chevron = (d: string) => (
  <svg viewBox="0 0 16 16" className="size-3.5" fill="none" aria-hidden="true">
    <path
      d={d}
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Radix hides the viewport's scrollbar, so these two are the only sign that a long list goes on. SelectContent renders both.
function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={cn(scrollButton, className)}
      {...props}
    >
      {chevron("M3.5 10 8 5.5 12.5 10")}
    </SelectPrimitive.ScrollUpButton>
  );
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={cn(scrollButton, className)}
      {...props}
    >
      {chevron("M3.5 6 8 10.5 12.5 6")}
    </SelectPrimitive.ScrollDownButton>
  );
}

type SelectContentProps = React.ComponentProps<
  typeof SelectPrimitive.Content
> & {
  container?: React.ComponentProps<typeof SelectPrimitive.Portal>["container"];
  /** Overrides the `intensity` set on `Select` for this menu's entrance. */
  intensity?: YanIntensity;
};

function SelectContent({
  className,
  children,
  position = "popper",
  sideOffset = 8,
  container,
  intensity: own,
  ...props
}: SelectContentProps) {
  const fx = React.useContext(SelectFxContext);
  const intensity = own ?? fx?.intensity ?? "kawaii";
  return (
    <SelectPrimitive.Portal container={container}>
      <SelectPrimitive.Content
        data-slot="select-content"
        data-intensity={intensity}
        position={position}
        sideOffset={sideOffset}
        onPointerMoveCapture={(event) => {
          // WebKit can report a stationary mouse when keyboard scrolling moves
          // an option under the pointer. Keep focus on the keyboard selection.
          if (
            event.pointerType === "mouse" &&
            event.movementX === 0 &&
            event.movementY === 0
          ) {
            event.stopPropagation();
          }
        }}
        className={cn(
          "relative z-50 max-h-(--radix-select-content-available-height) min-w-32 origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-[1.75rem] border-2 border-yan-border bg-yan-card text-yan-ink",
          "shadow-[0_6px_0_0_var(--yan-mint-edge),0_16px_25px_-12px_var(--yan-mint-edge)]",
          position === "popper" && "min-w-(--radix-select-trigger-width)",
          intensity === "kawaii" &&
            "data-[state=open]:animate-[yan-pop-in_0.32s_cubic-bezier(.34,1.56,.5,1)] data-[state=closed]:animate-[yan-pop-out_0.12s_ease-in] motion-reduce:animate-none",
          intensity === "subtle" &&
            "data-[state=open]:animate-[yan-fade-in_0.15s_ease-out] data-[state=closed]:animate-[yan-fade-out_0.1s_ease-in] motion-reduce:animate-none",
          className,
        )}
        {...props}
      >
        {/* off: no padding, so the flat highlight runs edge to edge and the menu's corners clip it. */}
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport
          data-slot="select-viewport"
          className={cn("isolate w-full", intensity !== "off" && "py-1.5")}
        >
          {intensity !== "off" && <SelectGlide intensity={intensity} />}
          <MenuIntensity value={intensity}>{children}</MenuIntensity>
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

function SelectLabel({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn(
        "px-5 pt-3 pb-1 text-[11px] font-extrabold tracking-widest text-yan-muted-foreground uppercase",
        className,
      )}
      {...props}
    />
  );
}

function SelectItem({
  className,
  children,
  onPointerUp,
  onKeyDown,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item>) {
  const fx = React.useContext(SelectFxContext);
  const intensity =
    React.useContext(MenuIntensity) ?? fx?.intensity ?? "kawaii";
  // Remember where this option was: by the time the value changes, the menu is gone.
  const mark = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    fx?.setPicked({ x: r.right - 20, y: r.top + r.height / 2 });
  };

  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex w-full cursor-pointer items-center gap-2 py-2.5 pr-11 pl-5 text-sm font-bold outline-none select-none",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[state=checked]:font-extrabold [&_svg]:pointer-events-none [&_svg]:shrink-0",
        // off: a flat highlight. Otherwise the gummy in SelectGlide is the highlight, and the text takes its ink.
        intensity === "off"
          ? "data-[highlighted]:bg-yan-accent data-[state=checked]:text-yan-ring"
          : [
              "transition-[color,padding] duration-150 data-[highlighted]:pl-6.5 motion-reduce:transition-none",
              "data-[highlighted]:text-yan-mint-foreground data-[highlighted]:[text-shadow:0_1px_0_rgb(255_255_255/0.4)]",
              "data-[state=checked]:not-data-[highlighted]:text-yan-ring",
            ],
        className,
      )}
      onPointerUp={(e) => {
        mark(e.currentTarget);
        onPointerUp?.(e);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") mark(e.currentTarget);
        onKeyDown?.(e);
      }}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <span
        data-slot="select-item-indicator"
        className="absolute right-5 grid size-4 place-items-center"
      >
        <SelectPrimitive.ItemIndicator>
          <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
            <path
              fill="currentColor"
              d="M8 14.2C2.2 10.3 1 7.4 1 5.2 1 3.3 2.5 2 4.3 2 5.8 2 7.1 2.9 8 4.3 8.9 2.9 10.2 2 11.7 2 13.5 2 15 3.3 15 5.2c0 2.2-1.2 5.1-7 9Z"
            />
          </svg>
        </SelectPrimitive.ItemIndicator>
      </span>
    </SelectPrimitive.Item>
  );
}

function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("border-t-2 border-dashed border-yan-border", className)}
      {...props}
    />
  );
}

export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
  SelectScrollUpButton,
  SelectScrollDownButton,
};
export type { SelectProps, SelectContentProps };

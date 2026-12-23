import { AltArrowDownIcon } from "@solar-icons/react/linear/alt-arrow-down";
import {
  SketchBadge,
  SketchButton,
  type SketchButtonProps,
  SketchText,
} from "blackchalk";
import type { ReactNode, Ref } from "react";

type ActionProps = SketchButtonProps & {
  hrefLang?: string;
  ref?: Ref<HTMLElement>;
};

export function Action({ style, ...props }: ActionProps) {
  return (
    <SketchButton
      {...props}
      style={{
        textTransform: "none",
        ...(props.variant === "tertiary" && { padding: 0 }),
        ...style,
      }}
    />
  );
}

export function Paragraph({ children }: { children: ReactNode }) {
  return (
    <SketchText
      className="description"
      size="2xs"
      style={{
        lineHeight: "var(--reading-height)",
        color: "var(--reading-ink)",
      }}
    >
      {children}
    </SketchText>
  );
}

export function Underline() {
  return (
    <svg
      aria-hidden="true"
      className="underline"
      viewBox="0 0 220 14"
      preserveAspectRatio="none"
      fill="currentColor"
    >
      <path d="M2 10Q63 -4 200 3Q224 4 216 6C145 3 68 6 9 13Q-1 14 2 10Z" />
      <path d="M40 12Q108 2 183 8Q196 9 184 10Q105 8 40 13Z" />
    </svg>
  );
}

export function Rays() {
  return (
    <svg
      className="rays"
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="currentColor"
    >
      <path d="M3 17Q1 14 5 2Q7 -1 9 3L5 16ZM11 21Q10 19 22 6Q27 5 24 10L13 21ZM14 28L29 21Q33 21 31 25Q17 30 14 28Z" />
    </svg>
  );
}

export function AccordionTitle({ children }: { children: ReactNode }) {
  return (
    <span className="accordion-title">
      {children}
      <AltArrowDownIcon className="accordion-arrow" size={18} />
    </span>
  );
}

export function TechStack({ items }: { items: string[] }) {
  return (
    <div className="stack">
      {items.map((item) => (
        <SketchBadge style={{ fontSize: "inherit" }} key={item} size="sm">
          {item}
        </SketchBadge>
      ))}
    </div>
  );
}

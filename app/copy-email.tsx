"use client";

import { CheckIcon } from "@solar-icons/react/linear/check";
import { CopyIcon } from "@solar-icons/react/linear/copy";
import { useEffect, useState } from "react";
import { email } from "./portfolio";
import { Action } from "./sketches";
import { type LocaleProps, strings } from "./strings";

export function CopyEmail({ locale }: LocaleProps) {
  const t = strings[locale];
  const [feedback, setFeedback] = useState("");
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(""), 2500);
    return () => clearTimeout(timer);
  }, [feedback]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setFeedback(t.copied);
    } catch {
      setFeedback(t.copyManually);
    }
  }

  return (
    <>
      <Action
        variant="tertiary"
        aria-label={t.copyEmail}
        title={t.copyEmail}
        onClick={copy}
        className="icon-link"
      >
        {feedback === t.copied ? (
          <CheckIcon size={22} />
        ) : (
          <CopyIcon size={22} />
        )}
      </Action>
      <output className="copy-status">{feedback}</output>
    </>
  );
}

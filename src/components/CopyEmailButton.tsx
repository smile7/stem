"use client";

import { useState } from "react";
import { CONTACT } from "@/content/site";

export function CopyEmailButton({
  label,
  copiedLabel,
}: {
  label: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <button type="button" className="btn btn-outline btn-sm" onClick={onCopy}>
      {copied ? copiedLabel : label}
    </button>
  );
}

"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: no alert(), just keep mailto link usable
    }
  };

  return (
    <button
      type="button"
      className="proof-copy"
      onClick={handleCopy}
      aria-live="polite"
    >
      {copied ? "Copied email!" : "Copy email"}
    </button>
  );
}

import { useCallback, useRef, useState } from "react";

/**
 * Copy text to the clipboard with a temporary "copied" flag
 * for UI feedback. Falls back to execCommand for older/locked-down
 * environments.
 */
export default function useClipboard(resetMs = 1500) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  const copy = useCallback(
    async (text) => {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), resetMs);
    },
    [resetMs]
  );

  return { copied, copy };
}

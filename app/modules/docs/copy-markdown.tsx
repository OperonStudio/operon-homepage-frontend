import { Check, Copy } from "@operonstudio/icons";
import { Button, toast } from "@operonstudio/ui";
import { useState } from "react";

/** Puts the page on the clipboard, for pasting into an assistant. */
export const CopyMarkdown = ({ path }: { path: string }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      const response = await fetch(path);
      if (!response.ok) throw new Error(String(response.status));
      await navigator.clipboard.writeText(await response.text());
      setCopied(true);
    } catch {
      toast.error("The page was not copied. Open its Markdown instead.");
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      startIcon={copied ? <Check size={14} /> : <Copy size={14} />}
      onClick={copy}
    >
      {copied ? "Copied" : "Copy as Markdown"}
    </Button>
  );
};

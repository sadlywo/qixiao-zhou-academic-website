import type { LocalizedString } from "@/data/types";
import { cn } from "@/lib/cn";

export function LocalizedText({ text, className }: { text: LocalizedString; className?: string }) {
  return (
    <>
      <span className={cn("lang-zh", className)}>{text.zh}</span>
      <span className={cn("lang-en", className)}>{text.en}</span>
    </>
  );
}

import { LocalizedText } from "@/components/LocalizedText";
import type { LocalizedString } from "@/data/types";

type ResearchInterest = {
  title: LocalizedString;
  description: LocalizedString;
};

export function ResearchInterestGrid({ interests }: { interests: readonly ResearchInterest[] }) {
  return (
    <div className="mt-4 grid gap-3 sm:grid-cols-2">
      {interests.map((interest) => {
        return (
          <article
            key={interest.title.en}
            className="rounded-sm border border-slate-200 bg-white px-4 py-3"
          >
            <h3 className="text-[15px] font-semibold text-ink">
              <LocalizedText text={interest.title} />
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              <LocalizedText text={interest.description} />
            </p>
          </article>
        );
      })}
    </div>
  );
}

import { LocalizedText } from "@/components/LocalizedText";
import type { Award } from "@/data/types";

function renderYear(year: Award["year"]) {
  return typeof year === "number" ? year : <LocalizedText text={year} />;
}

export function AwardList({ awards }: { awards: Award[] }) {
  return (
    <ol className="divide-y divide-slate-200">
      {awards.map((award) => (
        <li key={award.id} className="grid grid-cols-[76px_1fr] gap-4 py-3">
          <div>
            <p className="text-sm font-semibold text-slate-700">{renderYear(award.year)}</p>
            <p className="mt-0.5 text-[11px] uppercase leading-4 text-slate-500">
              <LocalizedText text={award.category} />
            </p>
          </div>
          <p className="text-sm leading-6 text-slate-700">
            <LocalizedText text={award.title} />
          </p>
        </li>
      ))}
    </ol>
  );
}

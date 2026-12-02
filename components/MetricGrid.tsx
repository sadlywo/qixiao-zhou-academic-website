import { LocalizedText } from "@/components/LocalizedText";
import { metrics, researchStatisticsNote } from "@/data/research";

export function MetricGrid() {
  return (
    <div><div className="mt-4 grid overflow-hidden rounded-sm border border-slate-200 bg-slate-50 sm:grid-cols-4">
      {metrics.map((metric) => (
        <div key={metric.label.en} className="border-b border-slate-200 p-4 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
          <p className="text-3xl font-semibold leading-none text-slate-800">{metric.value}</p>
          <p className="mt-2 text-xs leading-5 text-slate-600">
            <LocalizedText text={metric.label} />
          </p>
        </div>
      ))}
    </div><p className="mt-3 text-xs leading-6 text-slate-500"><LocalizedText text={researchStatisticsNote} /></p></div>
  );
}

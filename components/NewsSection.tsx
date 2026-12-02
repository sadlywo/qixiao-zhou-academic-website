import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { LocalizedText } from "@/components/LocalizedText";
import { SectionHeading } from "@/components/SectionHeading";
import { news } from "@/data/news";

export function NewsSection() {
  return (
    <section id="news" aria-labelledby="news-heading">
      <SectionHeading id="news-heading" title={{ zh: "最新动态", en: "News" }} />
      <ol className="mt-5 divide-y divide-slate-200">
        {news.map((item) => (
          <li key={`${item.date}-${item.href}`} className="grid gap-2 py-4 sm:grid-cols-[100px_1fr] sm:gap-6">
            <time dateTime={item.date} className="text-sm tabular-nums text-slate-500">{item.label}</time>
            <div>
              <p className="mb-1 text-[11px] font-medium text-teal-700"><LocalizedText text={item.category} /></p>
              <Link href={item.href} className="group text-sm leading-7 text-slate-700 hover:text-teal-800">
                <LocalizedText text={item.text} />
                <ArrowUpRight className="ml-1 inline text-slate-400 transition group-hover:text-teal-700" size={14} aria-hidden="true" />
              </Link>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

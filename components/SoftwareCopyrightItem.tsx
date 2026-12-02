import { LocalizedText } from "@/components/LocalizedText";
import { EvidenceFigure } from "@/components/EvidenceFigure";
import { Tag } from "@/components/Tag";
import { softwareCertificates } from "@/data/research-media";
import type { SoftwareCopyright } from "@/data/types";

export function SoftwareCopyrightItem({
  item,
  index
}: {
  item: SoftwareCopyright;
  index: number;
}) {
  const certificate = softwareCertificates[item.id];
  return (
    <article className="rounded-md border border-slate-200 bg-slate-50/30 p-5">
      {certificate ? <div className="mx-auto mb-5 max-w-64"><EvidenceFigure image={certificate.image} document /></div> : null}
      <div>
        <p className="mb-2 text-xs font-semibold tracking-wider text-slate-500">SOFTWARE / {String(index + 1).padStart(2, "0")}</p>
        <h3 className="text-[16px] font-semibold leading-7 text-ink">
          <LocalizedText text={item.title} />
        </h3>
        <p className="mt-1.5 text-sm leading-6 text-slate-600">
          <LocalizedText text={{ zh: "主要完成人：", en: "Contributors: " }} />
          <LocalizedText text={item.authors} />
        </p>
        {certificate ? <dl className="mt-3 space-y-1 text-xs leading-6 text-slate-600">
          <div><dt className="inline"><LocalizedText text={{ zh: "登记号：", en: "Registration: " }} /></dt><dd className="inline font-medium">{certificate.number}</dd></div>
          <div><dt className="inline"><LocalizedText text={{ zh: "登记日期：", en: "Registered: " }} /></dt><dd className="inline">{certificate.date}</dd></div>
          <div><dt className="inline"><LocalizedText text={{ zh: "著作权人：", en: "Copyright holder: " }} /></dt><dd className="inline"><LocalizedText text={certificate.holder} /></dd></div>
        </dl> : null}
        <div className="mt-3">
          <Tag>
            <LocalizedText text={item.status} />
          </Tag>
        </div>
      </div>
    </article>
  );
}

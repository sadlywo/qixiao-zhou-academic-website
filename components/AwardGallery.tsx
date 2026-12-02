import { EvidenceFigure } from "@/components/EvidenceFigure";
import { LocalizedText } from "@/components/LocalizedText";
import { awards } from "@/data/awards";
import { withBasePath } from "@/lib/paths";
import { awardEvidence, additionalAwardMaterials } from "@/data/award-evidence";

export function AwardGallery() {
  return (
    <div className="columns-1 gap-7 sm:columns-2">
      {awardEvidence.map(({ awardId, kind, image }) => {
        const award = awards.find((item) => item.id === awardId)!;
        return <article key={image.src} id={image.src.split("/").pop()?.replace(/\.[^.]+$/, "")} className="mb-8 break-inside-avoid rounded-md border border-slate-200 bg-white p-4">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-teal-800">
            <span>{typeof award.year === "number" ? award.year : <LocalizedText text={award.year} />}</span>
            <span aria-hidden="true">·</span><LocalizedText text={kind} />
          </div>
          <h2 className="mb-3 text-sm font-semibold leading-7 text-slate-800"><LocalizedText text={award.title} /></h2>
          <EvidenceFigure image={image} natural />
          {additionalAwardMaterials[awardId]?.map((material) => <a key={material.src} href={withBasePath(material.src)} target="_blank" rel="noreferrer" className="academic-link mt-3 block text-xs leading-5"><LocalizedText text={material.caption} /></a>)}
        </article>;
      })}
    </div>
  );
}

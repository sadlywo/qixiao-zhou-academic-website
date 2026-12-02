import { EvidenceFigure } from "@/components/EvidenceFigure";
import { LocalizedText } from "@/components/LocalizedText";
import { SectionHeading } from "@/components/SectionHeading";
import { patentCertificates } from "@/data/patent-certificates";
import { patentInventory } from "@/data/patent-inventory";
import { withBasePath } from "@/lib/paths";

export function PatentCertificateGallery() {
  const records = patentInventory.filter((record) => patentCertificates[record.applicationNumber]);
  return <section id="grant-certificates" className="mt-16" aria-labelledby="grant-certificates-heading">
    <SectionHeading id="grant-certificates-heading" title={{ zh: "部分授权证书", en: "Selected Grant Certificates" }} description={{ zh: "展示 19 项授权发明专利中的 9 项证书，点击可查看大图。", en: "Certificates for nine of the 19 granted inventions. Select an image to view it at full size." }} />
    <div className="mt-6 grid items-start gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
      {records.map((record) => {
        const images = patentCertificates[record.applicationNumber];
        return <article key={record.applicationNumber} id={`grant-${record.applicationNumber.replace(".", "-")}`}>
          <p className="text-xs font-medium text-teal-800">{record.grantNumber} · {record.grantDate}</p>
          <h3 className="mb-3 mt-2 min-h-14 text-sm font-semibold leading-6 text-slate-800"><LocalizedText text={record.title} /></h3>
          <EvidenceFigure image={images[0]} document />
          {images.slice(1).map((image, index) => <a key={image.src} href={withBasePath(image.src)} target="_blank" rel="noreferrer" className="academic-link mt-2 inline-block text-xs"><LocalizedText text={{ zh: `查看证书第 ${index + 2} 页`, en: `View certificate page ${index + 2}` }} /></a>)}
        </article>;
      })}
    </div>
  </section>;
}

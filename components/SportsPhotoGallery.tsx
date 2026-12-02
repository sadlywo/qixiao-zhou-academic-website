import { EvidenceFigure, type EvidenceImage } from "@/components/EvidenceFigure";

export function SportsPhotoGallery({ images }: { images: EvidenceImage[] }) {
  return <div data-sports-gallery className="columns-2 gap-3 sm:gap-4 md:columns-3">
    {images.map((image) => <div key={image.src} className="mb-3 break-inside-avoid sm:mb-4">
      <EvidenceFigure image={image} photograph natural showCaption={false} showZoomLabel={false} />
    </div>)}
  </div>;
}

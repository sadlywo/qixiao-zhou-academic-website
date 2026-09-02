import { Container } from "@/components/Container";
import { LocalizedText } from "@/components/LocalizedText";
import { homeCopy } from "@/data/home-copy";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/90">
      <Container className="flex flex-col gap-2 py-7 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {profile.copyrightYear} {profile.name}. <LocalizedText text={homeCopy.footer.description} />.
        </p>
        <p>
          {profile.affiliation} <LocalizedText text={homeCopy.footer.separator} /> {profile.researchDirection}
        </p>
      </Container>
    </footer>
  );
}

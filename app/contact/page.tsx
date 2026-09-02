import type { Metadata } from "next";

import { ContactLinks } from "@/components/ContactLinks";
import { Container } from "@/components/Container";
import { LocalizedText } from "@/components/LocalizedText";
import { PageHeader } from "@/components/PageHeader";
import { homeCopy } from "@/data/home-copy";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "联系",
  description: "周琦骁的学术联系方式。"
};

export default function ContactPage() {
  return (
    <main>
      <Container className="pb-24 pt-14">
        <PageHeader
          eyebrow={homeCopy.pages.contact.eyebrow}
          title={homeCopy.pages.contact.title}
          description={homeCopy.pages.contact.description}
        />
        <div className="space-y-8">
          <section>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Email</p>
            <a
              href={`mailto:${profile.email}`}
              className="academic-link mt-2 inline-block text-lg font-semibold"
            >
              {profile.email}
            </a>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
              <LocalizedText text={homeCopy.pages.contact.emailNote} />
            </p>
          </section>
          <ContactLinks />
        </div>
      </Container>
    </main>
  );
}

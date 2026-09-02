import Image from "next/image";
import Link from "next/link";
import { Github, GraduationCap, Mail } from "lucide-react";

import { Container } from "@/components/Container";
import { LocalizedText } from "@/components/LocalizedText";
import { homeCopy } from "@/data/home-copy";
import { profile } from "@/data/profile";

function HeroPortrait({ className = "" }: { className?: string }) {
  return (
    <figure className={className}>
      <div className="relative mx-auto w-40 md:w-44">
        <Image
          src="/images/qixiao-zhou-profile.jpg"
          alt="Portrait of Qixiao Zhou"
          width={220}
          height={300}
          priority
          className="aspect-[3/4] w-full rounded-sm border border-slate-200 bg-white object-cover object-[50%_18%]"
        />
      </div>
      <figcaption className="mt-2 text-center text-xs text-slate-500">
        <LocalizedText text={homeCopy.hero.portraitCaption} />
      </figcaption>
    </figure>
  );
}

export function Hero() {
  return (
    <section id="about" className="border-b border-slate-200">
      <Container className="grid gap-8 pb-14 pt-12 md:grid-cols-[1fr_190px] md:items-start">
        <div>
          <h1 className="text-[38px] font-semibold leading-tight text-ink sm:text-[44px]">
            <LocalizedText text={homeCopy.hero.name} />
          </h1>
          <p className="mt-1 text-base text-slate-500">
            <LocalizedText text={homeCopy.hero.alternateName} />
          </p>
          <p className="mt-3 max-w-2xl text-[17px] text-slate-700">
            <LocalizedText text={homeCopy.hero.position} />
          </p>

          <HeroPortrait className="mt-6 md:hidden" />

          <p className="mt-6 max-w-3xl text-[15px] leading-7 text-slate-700">
            <LocalizedText text={homeCopy.hero.about} />
          </p>
          <p className="mt-4 text-sm font-medium text-slate-700">
            <LocalizedText text={homeCopy.hero.focus} />
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            <a
              className="academic-link inline-flex items-center gap-1.5"
              href={profile.googleScholarUrl}
              target="_blank"
              rel="noreferrer"
            >
              <GraduationCap aria-hidden="true" size={15} />
              <LocalizedText text={homeCopy.hero.links.scholar} />
            </a>
            <a
              className="academic-link inline-flex items-center gap-1.5"
              href={profile.githubUrl}
              target={profile.githubUrl.startsWith("http") ? "_blank" : undefined}
              rel={profile.githubUrl.startsWith("http") ? "noreferrer" : undefined}
            >
              <Github aria-hidden="true" size={15} />
              <LocalizedText text={homeCopy.hero.links.github} />
            </a>
            <a className="academic-link inline-flex items-center gap-1.5" href={`mailto:${profile.email}`}>
              <Mail aria-hidden="true" size={15} />
              <LocalizedText text={homeCopy.hero.links.email} />
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <Link href="/publications" className="academic-link font-medium">
              <LocalizedText text={homeCopy.hero.actions.publications} />
            </Link>
            <Link href="/projects" className="academic-link font-medium">
              <LocalizedText text={homeCopy.hero.actions.projects} />
            </Link>
            <Link href="/patents" className="academic-link font-medium">
              <LocalizedText text={homeCopy.hero.actions.patents} />
            </Link>
            <Link href="/awards" className="academic-link font-medium">
              <LocalizedText text={homeCopy.hero.actions.awards} />
            </Link>
            <Link href="/cv" className="academic-link font-medium">
              <LocalizedText text={homeCopy.hero.actions.cv} />
            </Link>
            <Link href="/contact" className="academic-link font-medium">
              <LocalizedText text={homeCopy.hero.actions.contact} />
            </Link>
          </div>
        </div>
        <HeroPortrait className="hidden md:block" />
      </Container>
    </section>
  );
}

"use client";

import Image from "next/image";
import { SECTION_WRAPPER_CLASS } from "./SectionHeader";
import { useLanguage } from "../i18n/LanguageProvider";

export default function AboutSection() {
  const { dictionary } = useLanguage();

  return (
    <section id="about" className={SECTION_WRAPPER_CLASS}>
      <header className="section-header">
        <h2 className="section-title">{dictionary.about.title}</h2>
      </header>

      <div className="about-layout">
        <div className="about-photo">
          <Image
            src="/me.png"
            alt={dictionary.about.imageAlt}
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover"
          />
        </div>

        <article className="about-copy-card">
          <p>
            {dictionary.about.introBeforeName} <strong>Mohamed Lehdhane</strong>
            {dictionary.about.introAfterName}
          </p>
          <p>{dictionary.about.network}</p>
          <p>{dictionary.about.goal}</p>
        </article>
      </div>
    </section>
  );
}

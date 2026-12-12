"use client";

import Image from "next/image";
import { BookOpen, Route, Target } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const aboutCards = [
  {
    title: "My Path",
    description:
      "I started in information systems development, building web applications. That made me want to understand how to protect them, which led me to cybersecurity.",
    icon: Route,
  },
  {
    title: "How I Learn",
    description:
      "By doing: I build projects, follow Cisco and Coursera courses, and practise what I learn step by step.",
    icon: BookOpen,
  },
  {
    title: "My Goal",
    description:
      "To become a SOC Analyst and work on the Blue Team side: watching, detecting and responding.",
    icon: Target,
  },
];

export default function AboutSection({ basePath }: { basePath: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (!("IntersectionObserver" in window)) {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setHasEntered(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="scroll-mt-20 border-t border-cyan-900/30 py-10 lg:scroll-mt-[130px] lg:py-12"
    >
      <div
        className={`transition-[opacity,transform] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
          hasEntered ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <header className="mb-6 space-y-2 border-b border-cyan-900/30 pb-4">
          <h2 className="text-2xl font-bold tracking-widest text-fuchsia-400 drop-shadow-[0_0_8px_rgba(232,121,249,0.6)]">
            {"// ABOUT_ME"}
          </h2>
          <p className="text-xs font-mono text-cyan-700">
            From building applications to securing them.
          </p>
        </header>

        <div className="grid items-stretch gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="self-center rounded-[24px] bg-gradient-to-br from-cyan-300/80 via-cyan-500/25 to-fuchsia-400/80 p-[1.5px] shadow-[0_0_30px_rgba(34,211,238,0.12),0_0_34px_rgba(232,121,249,0.1)]">
            <div className="overflow-hidden rounded-[22px] bg-[#080b14] p-2">
              <Image
                src={`${basePath}/me.png`}
                alt="Mohamed Lehdhane"
                width={2136}
                height={2320}
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 60vw, 100vw"
                className="h-auto w-full rounded-[16px] object-contain"
              />
            </div>
          </div>

          <div className="grid gap-4 lg:grid-rows-3">
            {aboutCards.map(({ title, description, icon: Icon }) => (
              <article
                key={title}
                className="group flex items-start gap-4 rounded-[20px] border border-cyan-100/10 bg-[#0a0a1a]/85 p-5 shadow-[0_12px_36px_rgba(0,0,0,0.28)] backdrop-blur-sm transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-fuchsia-400/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.14),0_0_38px_rgba(232,121,249,0.12)] motion-reduce:transition-none"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-cyan-300/20 bg-cyan-400/10 text-cyan-200">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cyan-100/70">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

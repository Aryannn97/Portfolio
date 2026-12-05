"use client";

import { gallery, hobbies } from "@/data/portfolio";
import { Icon } from "../Icon";
import { Reveal, SectionHead } from "../ui";

export function Beyond() {
  return (
    <section id="beyond" className="relative mx-auto max-w-7xl px-6 py-28">
      <SectionHead eyebrow="Beyond the code" title="When I'm not" accent="training models" />
      <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
        {/* Polaroid stack */}
        <Reveal className="relative mx-auto h-[440px] w-full max-w-[460px]">
          {gallery.map((g, i) => {
            const rot = [-8, 5, -2][i];
            const pos = ["left-0 top-6", "right-0 top-0", "left-1/2 -translate-x-1/2 top-24"][i];
            return (
              <figure
                key={g.src}
                className={`absolute ${pos} w-[220px] rounded-lg bg-[#f4f1ea] p-2.5 pb-10 shadow-2xl transition duration-500 hover:z-20 hover:scale-105 hover:rotate-0 sm:w-[240px]`}
                style={{ transform: `rotate(${rot}deg)`, zIndex: i === 2 ? 10 : i }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.src} alt={g.caption} className="h-[230px] w-full rounded-sm object-cover sm:h-[260px]" loading="lazy" />
                <figcaption className="absolute inset-x-0 bottom-2.5 text-center font-[cursive] text-sm text-[#2b2b2b]">{g.caption}</figcaption>
              </figure>
            );
          })}
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {hobbies.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.06} className={i === hobbies.length - 1 ? "sm:col-span-2" : ""}>
              <div className="card group relative h-full overflow-hidden rounded-2xl p-5 transition duration-300 hover:-translate-y-1" style={{ ["--hc" as string]: h.color }}>
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition duration-500 group-hover:opacity-40" style={{ background: h.color }} />
                <span className="grid h-11 w-11 place-items-center rounded-xl transition duration-300 group-hover:rotate-[-8deg] group-hover:scale-110" style={{ background: `${h.color}22`, color: h.color }}>
                  <Icon name={h.icon} size={22} />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-white">{h.title}</h3>
                <p className="mt-1 text-sm text-muted">{h.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

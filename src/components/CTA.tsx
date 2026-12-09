"use client";

import { useContent } from "@/context/ContentContext";
import { getContactHref } from "@/lib/contactLink";

export default function CTA() {
  const { content } = useContent();
  const cta = content.home.cta;

  return (
    <section className="bg-gradient-to-r from-[#002044] via-[#0b2447] to-[#002044] text-white py-16">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold tracking-wide text-white mb-2">
            {cta.title}
          </h2>
          <p className="text-gray-300 text-xs md:text-sm max-w-xl">
            {cta.subtitle}
          </p>
        </div>

        <a
          href={getContactHref(cta.buttonLink)}
          className="bg-[#dbae6b] text-[#002044] hover:bg-white px-8 py-3.5 font-bold text-xs uppercase tracking-wider transition-colors shrink-0 shadow-lg rounded-sm"
        >
          {cta.buttonText} &rarr;
        </a>
      </div>
    </section>
  );
}

"use client";

import { ArrowUpRight, Rocket } from "lucide-react";
import { useState } from "react";
import { products, type Product } from "@/data/profile";
import { asset, cn } from "@/lib/utils";
import { GitHubIcon, Pill, PillLink, Reveal, Section } from "./ui";

function Shot({ product }: { product: Product }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <a
      href={product.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${product.name}`}
      className="group relative block aspect-[16/10] overflow-hidden rounded-t-2xl border-b border-line bg-accent-soft"
    >
      {!loaded && <div className="absolute inset-0 bg-soft" />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(product.image)}
        alt={`Screenshot of ${product.name}`}
        loading="lazy"
        // Catch images that finished loading before hydration attached onLoad.
        ref={(img) => {
          if (img?.complete && img.naturalWidth) setLoaded(true);
        }}
        onLoad={() => setLoaded(true)}
        className={cn(
          "size-full object-cover object-top transition-opacity duration-1000 ease-out",
          loaded ? "opacity-100" : "opacity-0",
        )}
      />
    </a>
  );
}

export function LiveProducts() {
  if (!products.length) return null;
  return (
    <Section id="live" icon={Rocket} title="Live Products" subtitle="Built, shipped and in use." tinted>
      <div className="grid gap-6 md:grid-cols-3">
        {products.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.1} className="h-full">
            <article className="flex h-full flex-col rounded-2xl border border-line bg-white transition-shadow duration-500 hover:shadow-[0_20px_50px_-28px_rgba(11,31,58,0.18)]">
              <Shot product={p} />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  {p.badge && <Pill className="py-0.5 text-[10px]">{p.badge}</Pill>}
                </div>
                <p className="mt-1 text-sm text-ink">{p.description}</p>
                <div className="mt-auto flex gap-2 pt-5">
                  <PillLink href={p.url}>
                    Visit <ArrowUpRight className="size-3.5" />
                  </PillLink>
                  {p.repo && (
                    <PillLink href={p.repo}>
                      <GitHubIcon className="size-3.5" /> Code
                    </PillLink>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

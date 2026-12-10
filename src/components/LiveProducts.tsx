"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Lock, RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import { products, type Product } from "@/data/profile";
import { asset, cn } from "@/lib/utils";
import { GitHubIcon, Reveal, Section, Tag } from "./ui";

type Status = "checking" | "online" | "unreachable";

/**
 * Reachability check from the visitor's browser. `no-cors` gives an opaque
 * response — it resolves if the host answered and rejects on network failure.
 */
function useStatus(url: string): Status {
  const [status, setStatus] = useState<Status>("checking");
  useEffect(() => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8000);
    fetch(url, { mode: "no-cors", cache: "no-store", signal: ctrl.signal })
      .then(() => setStatus("online"))
      .catch(() => setStatus("unreachable"))
      .finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [url]);
  return status;
}

function StatusDot({ url }: { url: string }) {
  const status = useStatus(url);
  const label = { checking: "checking", online: "online", unreachable: "unreachable" }[status];
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-subtle" title="Checked live from your browser">
      <span className="relative flex size-2">
        {status === "online" && (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-50 motion-reduce:hidden" />
        )}
        <span
          className={cn(
            "relative inline-flex size-2 rounded-full",
            status === "online" ? "bg-accent" : status === "checking" ? "bg-subtle" : "bg-amber-500",
          )}
        />
      </span>
      {label}
    </span>
  );
}

const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

function BrowserFrame({ product }: { product: Product }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <a
      href={product.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${product.name} (live site)`}
      className="group block overflow-hidden rounded-xl border border-line-strong bg-elev shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)]"
    >
      <div className="flex items-center gap-3 border-b border-line px-3 py-2">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md border border-line bg-bg px-2.5 py-1 font-mono text-[11px] text-muted">
          <Lock className="size-3 shrink-0 text-subtle" />
          <span className="truncate">{host(product.url)}</span>
        </div>
        <RotateCw className="size-3.5 text-subtle" />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-bg">
        {!loaded && <div className="absolute inset-0 animate-pulse bg-line/60" />}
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
            "size-full object-cover object-top transition-[transform,opacity] duration-700 ease-out group-hover:scale-[1.02]",
            loaded ? "opacity-100" : "opacity-0",
          )}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-end p-3 opacity-0 transition-opacity group-hover:opacity-100">
          <span className="inline-flex items-center gap-1 rounded-md bg-fg px-2.5 py-1 text-xs font-medium text-bg">
            Open live <ArrowUpRight className="size-3.5" />
          </span>
        </div>
      </div>
    </a>
  );
}

export function LiveProducts() {
  const [active, setActive] = useState(0);
  const product = products[active];

  useEffect(() => {
    // Palette / terminal can select a product.
    const onSelect = (e: Event) => {
      const i = products.findIndex((p) => p.id === (e as CustomEvent<string>).detail);
      if (i >= 0) setActive(i);
    };
    window.addEventListener("product:select", onSelect);
    return () => window.removeEventListener("product:select", onSelect);
  }, []);

  if (!products.length) return null;

  return (
    <Section
      id="live"
      index="02"
      label="live products"
      title="Shipped & live"
      description="Products I've built and shipped."
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.5fr)]">
        {/* Product selector */}
        <Reveal className="lg:sticky lg:top-24 lg:self-start">
          <div role="tablist" aria-label="Live products" aria-orientation="vertical" className="flex flex-col gap-2">
            {products.map((p, i) => (
              <button
                key={p.id}
                role="tab"
                id={`tab-${p.id}`}
                aria-selected={i === active}
                aria-controls="live-panel"
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                    e.preventDefault();
                    setActive((a) => (a + 1) % products.length);
                  } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                    e.preventDefault();
                    setActive((a) => (a - 1 + products.length) % products.length);
                  }
                }}
                className={cn(
                  "spotlight relative rounded-xl border p-4 text-left transition-colors",
                  i === active ? "border-accent/50 bg-elev" : "border-line hover:border-line-strong",
                )}
              >
                {i === active && (
                  <motion.span
                    layoutId="live-active"
                    className="absolute inset-y-3 left-0 w-[2px] rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-subtle">0{i + 1}</span>
                  <span className="font-medium">{p.name}</span>
                  {p.badge && (
                    <span className="rounded-full border border-line px-1.5 font-mono text-[10px] text-muted">{p.badge}</span>
                  )}
                  <span className="ml-auto">
                    <StatusDot url={p.url} />
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted">{p.tagline}</p>
              </button>
            ))}
          </div>
        </Reveal>

        {/* Preview + details */}
        <div id="live-panel" role="tabpanel" aria-labelledby={`tab-${product.id}`} className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <BrowserFrame product={product} />

              <div className="mt-6 grid gap-6 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
                <div>
                  <p className="leading-relaxed text-muted">{product.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {product.focus.map((f) => (
                      <Tag key={f}>{f}</Tag>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <a
                      href={product.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-fg px-3.5 text-sm font-medium text-bg hover:opacity-90"
                    >
                      Visit live <ArrowUpRight className="size-4" />
                    </a>
                    {product.repo && (
                      <a
                        href={product.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line-strong px-3.5 text-sm hover:border-subtle"
                      >
                        <GitHubIcon className="size-3.5" /> Source
                      </a>
                    )}
                  </div>
                </div>
                <ul className="space-y-2">
                  {product.features.map((f) => (
                    <li key={f} className="flex gap-2 text-sm text-muted">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}

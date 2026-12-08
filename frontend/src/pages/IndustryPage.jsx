import { useEffect } from "react";
import { useParams, useNavigate, Navigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { industries } from "@/data/industries";
import { slugify } from "@/data/products";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal, MaskedLine } from "@/components/Reveal";

export default function IndustryPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const industry = industries.find((i) => i.slug === slug);

  useEffect(() => {
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [slug]);

  if (!industry) return <Navigate to="/" replace />;

  return (
    <main className="bg-white" data-testid={`industry-page-${industry.slug}`}>
      <Nav />

      <section className="border-b border-line pt-16">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-16 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:pt-24">
          <div className="lg:col-span-7">
            <button
              data-testid="industry-back-link"
              onClick={() => navigate("/#industries")}
              className="mb-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500 transition-colors duration-200 hover:text-brand"
            >
              <ArrowLeft className="h-4 w-4" /> All industries
            </button>
            <p className="mb-6 font-display text-lg font-semibold tracking-tight text-brand">
              {industry.title}
            </p>
            <h1 className="font-display text-[2rem] font-bold leading-[1.02] tracking-[-0.01em] text-ink sm:text-5xl lg:text-6xl">
              <MaskedLine delay={0.1}>{industry.tagline}</MaskedLine>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg" data-testid="industry-hero-copy">
              {industry.heroCopy}
            </p>
          </div>
          <div className="relative lg:col-span-5">
            <Reveal delay={0.2}>
              <div className="pointer-events-none absolute inset-0 hidden border border-brand sm:-left-4 sm:-top-4 sm:block sm:h-full sm:w-full" />
              <div className="relative aspect-[4/3] overflow-hidden border border-line bg-paper">
                <img
                  src={industry.img}
                  alt={industry.title}
                  className="h-full w-full object-cover"
                  data-testid="industry-hero-image"
                />
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 border-l border-t border-line sm:grid-cols-3" data-testid="industry-stats">
            {industry.stats.map((s) => (
              <div key={s.label} className="border-b border-r border-line px-4 py-6 sm:px-6 sm:py-8">
                <p className="font-display text-2xl font-bold tracking-tight text-ink sm:text-4xl">{s.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 lg:py-32" data-testid="industry-challenges">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-12">
          <Reveal>
            <h2 className="max-w-3xl font-display text-[2rem] font-bold tracking-[-0.01em] text-ink sm:text-5xl">
              What we solve.
            </h2>
          </Reveal>
          <div className="mt-12">
            {industry.challenges.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <div className="grid grid-cols-12 gap-4 border-t border-line py-8 sm:gap-6 sm:py-10" data-testid={`industry-challenge-${i + 1}`}>
                  <span className="col-span-3 font-display text-3xl font-light text-slate-300 sm:col-span-2 sm:text-4xl lg:text-6xl">
                    0{i + 1}
                  </span>
                  <div className="col-span-9 sm:col-span-10">
                    <h3 className="font-display text-xl font-bold tracking-tight text-ink lg:text-3xl">
                      {c.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 md:text-base">
                      {c.copy}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper py-16 sm:py-24 lg:py-32" data-testid="industry-offerings">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-12">
          <Reveal>
            <h2 className="max-w-3xl font-display text-[2rem] font-bold tracking-[-0.01em] text-ink sm:text-5xl">
              Ready to deploy.
            </h2>
          </Reveal>
          <div className="mt-16 grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-2">
            {industry.offerings.map((o, i) => (
              <Reveal key={o.title} delay={i * 0.06} className="bg-white">
                <div className="spotlight group h-full p-6 transition-colors duration-300 sm:p-8 lg:p-10 lg:hover:bg-ink" data-testid={`industry-offering-${i + 1}`}>
                  <span className="font-display text-sm font-medium text-slate-400 transition-colors duration-300 lg:group-hover:text-slate-500">
                    /0{i + 1}
                  </span>
                  <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-ink transition-colors duration-300 lg:text-2xl lg:group-hover:text-white">
                    {o.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 transition-colors duration-300 lg:group-hover:text-slate-300">
                    {o.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {industry.products?.length > 0 && (
        <section className="border-t border-line py-16 sm:py-24 lg:py-32" data-testid="industry-products">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-12">
            <Reveal>
              <h2 className="max-w-3xl font-display text-[2rem] font-bold tracking-[-0.01em] text-ink sm:text-5xl">
                Built by us. Proven here.
              </h2>
            </Reveal>
            <div className="mt-16 grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
              {industry.products.map((p, i) => (
                <Reveal key={p.name} delay={i * 0.06} className="bg-white">
                  <div
                    className="spotlight group flex h-full cursor-pointer flex-col p-6 transition-colors duration-300 sm:p-8 lg:p-10 lg:hover:bg-ink"
                    onClick={() => navigate(`/products/${slugify(p.name)}`)}
                    data-testid={`industry-product-${i + 1}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="border border-brand px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-brand">
                        Product
                      </span>
                      <span className="font-display text-sm font-medium text-slate-400 transition-colors duration-300 lg:group-hover:text-slate-500">
                        /0{i + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-ink transition-colors duration-300 sm:mt-8 sm:text-3xl lg:group-hover:text-white">
                      {p.name}
                    </h3>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600 transition-colors duration-300 lg:group-hover:text-slate-300">
                      {p.copy}
                    </p>
                    <div className="mt-8 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="border border-line px-3 py-1 text-xs font-medium text-slate-500 transition-colors duration-300 lg:group-hover:border-slate-700 lg:group-hover:text-slate-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-slate-800 bg-ink py-16 text-white sm:py-24" data-testid="industry-cta-band">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-8 px-5 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-12">
          <Reveal>
            <h2 className="max-w-2xl font-display text-[2rem] font-bold tracking-[-0.01em] sm:text-5xl">
              Let's build this.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400 md:text-base">
              A senior engineer will respond. Not a sales rep.
            </p>
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}

const evidence = [
    {
        kpi: "13",
        unit: "clinics checked",
        ctx: "Woodbury, Maplewood, Oakdale and Stillwater. Every field compared against the clinic's own site and its public listing on one date.",
        href: "https://index.metalmindtech.com/",
        label: "Open the index",
    },
    {
        kpi: "4",
        unit: "confirmed contradictions",
        ctx: "Phone numbers, weekend hours, booking paths. Each carries the exact wording, the source URL and the date observed.",
        href: "https://index.metalmindtech.com/",
        label: "See the findings",
    },
    {
        kpi: "100",
        unit: "point rubric",
        ctx: "Identity, pricing, trust and crawl policy. Every point is a reproducible test with a timestamp — not a score we invented.",
        href: "https://agentready.metalmindtech.com/sample-report",
        label: "Read a live report",
    },
    {
        kpi: "0",
        unit: "rankings promised",
        ctx: "We do not control the engines. We publish what can be verified, date it, and correct it in public when we are wrong.",
        href: "https://index.metalmindtech.com/methodology.html",
        label: "Read the method",
    },
];

export default function SocialProof() {
    return (
        <section
            data-testid="social-proof-section"
            className="border-y border-white/5 bg-[#0A0A0A] py-16 md:py-20"
        >
            <div className="mx-auto max-w-7xl px-5 md:px-10">
                <div className="mb-10 flex flex-col items-start justify-between gap-2 md:flex-row md:items-end">
                    <p className="font-mono-plex text-[10px] uppercase tracking-[0.32em] text-white/45">
                        / 02 — Evidence, not testimonials
                    </p>
                    <p className="font-mono-plex text-[10px] uppercase tracking-[0.32em] text-white/30">
                        Every claim dated · source linked
                    </p>
                </div>

                <p className="reveal max-w-3xl text-[15px] leading-relaxed text-white/60 md:text-base">
                    No client logos. No borrowed numbers. The work below is
                    public, dated, and open in a new tab — check it before you
                    believe anything else on this page.
                </p>

                <div className="reveal mt-10 grid grid-cols-1 gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
                    {evidence.map((o, i) => (
                        <a
                            key={o.unit}
                            href={o.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid={`outcome-card-${i}`}
                            className="group relative flex flex-col bg-[#0E0E0E] p-7 transition-colors duration-300 hover:bg-[#121212]"
                        >
                            <span className="font-mono-plex absolute right-5 top-5 text-[10px] uppercase tracking-[0.3em] text-white/30">
                                0{i + 1}
                            </span>
                            <div className="font-display text-4xl font-800 tracking-tight text-white md:text-5xl">
                                {o.kpi}
                            </div>
                            <div className="font-mono-plex mt-2 text-[11px] uppercase tracking-[0.22em] text-[#E6843A]">
                                {o.unit}
                            </div>
                            <p className="mt-5 flex-1 text-[13px] leading-relaxed text-white/55">
                                {o.ctx}
                            </p>
                            <span className="font-mono-plex mt-6 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-white/45 transition-colors group-hover:text-white/85">
                                {o.label} <span aria-hidden="true">↗</span>
                            </span>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}

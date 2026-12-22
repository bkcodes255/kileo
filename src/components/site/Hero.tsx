export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-3xl px-6 pt-16 pb-14 sm:pt-24 sm:pb-20">
      <p className="ledger-line font-mono text-xs tracking-widest text-ink-soft uppercase">
        Brian Kileo — CPA (T) · SAP FI · MBA Business Analytics
      </p>
      <h1
        className="ledger-line mt-4 font-heading text-4xl leading-[1.1] font-bold tracking-tight sm:text-5xl"
        style={{ animationDelay: "80ms" }}
      >
        I build systems that have to balance. Literally!
      </h1>

      {/* On a narrow screen the dotted leader becomes a line break, so each
          value sits under its label instead of running off the card. */}
      <div
        role="img"
        aria-label="Ledger entry: Debit, finance and audit — CPA (T), SAP FI, four years accounts payable and audit. Credit, data and build — Python, SQL, PostgreSQL. Balance: the same person does both. Balanced."
        className="@container mt-10 rounded-md border border-rule bg-card px-5 py-4 font-mono text-sm tabular-figures sm:text-base"
      >
        <div
          className="ledger-line flex flex-wrap items-baseline gap-x-3 @lg:flex-nowrap @lg:whitespace-nowrap"
          style={{ animationDelay: "220ms" }}
        >
          <span className="w-8 shrink-0 text-ink-soft">DR</span>
          <span className="min-w-0 flex-1 @lg:flex-none">Finance &amp; audit</span>
          <span className="basis-full border-dotted border-rule @lg:flex-1 @lg:border-b" aria-hidden />
          <span className="ml-11 text-[0.86em] text-ink-soft @lg:ml-0 @lg:text-[1em]">
            CPA (T) · SAP FI · 4yr AP/audit
          </span>
        </div>
        <div
          className="ledger-line mt-2 flex flex-wrap items-baseline gap-x-3 @lg:flex-nowrap @lg:whitespace-nowrap"
          style={{ animationDelay: "340ms" }}
        >
          <span className="w-8 shrink-0 text-verified">CR</span>
          <span className="min-w-0 flex-1 @lg:flex-none">Data &amp; build</span>
          <span className="basis-full border-dotted border-rule @lg:flex-1 @lg:border-b" aria-hidden />
          <span className="ml-11 text-[0.86em] text-ink-soft @lg:ml-0 @lg:text-[1em]">
            Python · SQL · PostgreSQL
          </span>
        </div>
        <div className="my-3 border-t border-rule" aria-hidden />
        <div
          className="ledger-line flex flex-wrap items-baseline gap-x-3 font-semibold @lg:flex-nowrap @lg:whitespace-nowrap"
          style={{ animationDelay: "460ms" }}
        >
          <span className="w-8 shrink-0">BAL</span>
          <span className="min-w-0 flex-1 @lg:flex-none">→ the same person does both</span>
          <span className="basis-full border-dotted border-rule @lg:flex-1 @lg:border-b" aria-hidden />
          <span className="stamp-in ml-11 text-verified @lg:ml-0" style={{ animationDelay: "620ms" }}>
            ✓ BALANCED
          </span>
        </div>
      </div>
    </section>
  );
}

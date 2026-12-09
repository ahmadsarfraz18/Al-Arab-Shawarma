import { createFileRoute } from "@tanstack/react-router";

const HOLD_MESSAGE =
  "This storefront has been automatically placed on hold due to prolonged inactivity and zero live order traffic. Re-activation requires manual server verification and billing clearance through your technical provider.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Al-Arab Shawarma — Website Temporarily Unavailable" },
      { name: "robots", content: "noindex, nofollow" },
      {
        name: "description",
        content: HOLD_MESSAGE,
      },
      { property: "og:title", content: "Al-Arab Shawarma — Website Temporarily Unavailable" },
      {
        property: "og:description",
        content: HOLD_MESSAGE,
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: HoldPage,
});

function HoldPage() {
  return (
    <main
      id="main"
      className="flex min-h-screen flex-col items-center justify-center bg-background px-6 py-16 text-center"
    >
      <div className="w-full max-w-xl rounded-2xl border border-border bg-card px-8 py-12 shadow-card-soft sm:px-12 sm:py-14">
        <p className="font-display text-xl font-bold text-foreground sm:text-2xl">
          Al-Arab <span className="text-gradient-gold">Shawarma</span>
        </p>

        <div className="mx-auto mt-5 h-px w-16 bg-gradient-brand" />

        <p className="mx-auto mt-6 w-fit max-w-full rounded-full border border-brand/40 bg-brand/10 px-4 py-1.5 text-[11px] font-bold uppercase leading-snug tracking-[0.12em] text-brand sm:text-xs">
          DOMAIN &amp; HOSTING SUSPENDED DUE TO INACTIVITY
        </p>

        <h1 className="mt-6 font-display text-3xl font-bold text-foreground sm:text-4xl">
          Website Temporarily Unavailable
        </h1>

        <p className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {HOLD_MESSAGE}
        </p>
      </div>
    </main>
  );
}

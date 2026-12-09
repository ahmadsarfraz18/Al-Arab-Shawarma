import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Al-Arab Shawarma — Service Temporarily Unavailable" },
      { name: "robots", content: "noindex, nofollow" },
      {
        name: "description",
        content:
          "Al-Arab Shawarma is temporarily unavailable. Please contact the site administrator for assistance.",
      },
      { property: "og:title", content: "Al-Arab Shawarma — Service Temporarily Unavailable" },
      {
        property: "og:description",
        content:
          "This website is currently on temporary hold pending account activation. Please contact the site administrator for assistance.",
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
        <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
          Al-Arab <span className="text-gradient-gold">Shawarma</span>
        </h1>

        <div className="mx-auto mt-5 h-px w-16 bg-gradient-brand" />

        <p className="mt-6 inline-flex items-center rounded-full border border-brand/40 bg-brand/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-brand sm:text-sm">
          Service Temporarily Unavailable
        </p>

        <p className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
          This website is currently on temporary hold pending account activation. Please contact the
          site administrator for assistance.
        </p>
      </div>
    </main>
  );
}

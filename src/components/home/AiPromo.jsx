import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

const STEPS = [
  'Degree, branch and semester',
  'Subject and learning level',
  'Budget and new / used preference',
];

export default function AiPromo() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="relative overflow-hidden rounded-[28px] bg-primary px-6 py-12 text-white sm:px-12">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-50" />
        <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />

        <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
              <Sparkles className="h-3.5 w-3.5" /> AI Book Finder
            </span>
            <h2 className="mt-5 text-2xl font-extrabold leading-tight text-white sm:text-[2.1rem]">
              Not sure which book to buy this semester?
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/65">
              Answer three quick questions and BookNest matches real titles from the live
              catalogue — with a clear reason for every recommendation, and the cheapest
              copy first.
            </p>
            <Link
              to="/ai-finder"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-primary transition hover:gap-3"
            >
              Try the AI Book Finder <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <ol className="space-y-3">
            {STEPS.map((step, index) => (
              <li
                key={step}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3.5 backdrop-blur"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-primary">
                  {index + 1}
                </span>
                <span className="text-sm text-white/80">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
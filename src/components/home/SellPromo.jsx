import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Image } from '@/components/ui/image';

const SELL_IMAGE =
  'https://media.base44.com/images/public/6af8236cd5356bf367eb4e9f/767221b25_generated_1e932e41.png';

const POINTS = [
  'List your textbook in under two minutes',
  'Set your own price and condition',
  'Every listing is reviewed before it goes live',
];

export default function SellPromo() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-4 pt-16 sm:px-6">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-[26px] border border-border/70 bg-white">
          <Image
            src={SELL_IMAGE}
            alt="A used textbook with a pencil, sticky note and glasses on a desk"
            className="aspect-[3/2] w-full object-cover"
          />
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
            Turn books into cash
          </p>
          <h2 className="mt-2 text-2xl font-extrabold leading-tight sm:text-3xl">
            Finished with a subject? Sell the book to the next batch.
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            BookNest gives your used textbooks a second semester. Add a photo, describe the
            condition honestly, and we will handle the buyer.
          </p>

          <ul className="mt-6 space-y-3">
            {POINTS.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-slate-600">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                {point}
              </li>
            ))}
          </ul>

          <Link
            to="/sell"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:gap-3 hover:bg-primary/90"
          >
            List a book for sale <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
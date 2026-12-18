import { Link } from 'react-router-dom';
import { ArrowRight, BookMarked, Sparkles, Truck } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { Button } from '@/components/ui/button';

const HERO_IMAGE =
  'https://media.base44.com/images/public/6af8236cd5356bf367eb4e9f/d1bbc8024_generated_6e4896c1.png';

const TRUST = [
  { icon: BookMarked, label: '20+ new titles' },
  { icon: Truck, label: 'Free delivery over ₹999' },
  { icon: Sparkles, label: 'AI book matching' },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary text-white">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-60" />
      <div className="pointer-events-none absolute -right-32 -top-40 h-[420px] w-[420px] rounded-full bg-accent/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
            <Sparkles className="h-3.5 w-3.5" />
            AI-powered bookstore
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-[3.4rem]">
            Your Next Favourite
            <br />
            Book Is Just a{' '}
            <span className="relative inline-block">
              <span className="relative z-10">Click</span>
              <span className="absolute inset-x-0 bottom-1.5 z-0 h-3 rounded-sm bg-accent/60" />
            </span>{' '}
            Away.
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/70 sm:text-base">
            Discover new books, find affordable second-hand textbooks and sell the books
            you no longer need — all in one student bookstore.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-accent px-6 text-sm font-bold text-primary hover:bg-accent/90"
            >
              <Link to="/new-books">
                Explore Books
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/25 bg-transparent px-6 text-sm font-semibold text-white hover:bg-white hover:text-primary"
            >
              <Link to="/sell">Sell Your Books</Link>
            </Button>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            {TRUST.map((item) => (
              <span key={item.label} className="flex items-center gap-2 text-xs text-white/60">
                <item.icon className="h-4 w-4 text-accent" />
                {item.label}
              </span>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-[26px] border border-white/15 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]">
            <Image
              src={HERO_IMAGE}
              alt="A stack of academic textbooks on a desk in morning light"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="absolute -bottom-6 left-3 right-3 rounded-2xl border border-white/15 bg-[#0E1F36]/90 p-4 backdrop-blur-md sm:left-6 sm:right-auto sm:w-[290px]">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent/15 text-accent">
                <Sparkles className="h-4 w-4" />
              </span>
              <p className="text-sm font-semibold text-white">AI Book Finder</p>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-white/60">
              Tell us your branch, semester and budget — we match real titles from the
              BookNest catalogue.
            </p>
            <Link
              to="/ai-finder"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:gap-2.5"
            >
              Find my books <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
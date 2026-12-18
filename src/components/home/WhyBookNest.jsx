import { BadgeIndianRupee, BookCopy, PackageCheck, Sparkles, Users } from 'lucide-react';

const REASONS = [
  {
    icon: BadgeIndianRupee,
    title: 'Affordable textbooks',
    copy: 'Semester essentials priced for student budgets, with clear new-versus-used savings.',
  },
  {
    icon: BookCopy,
    title: 'New and second-hand',
    copy: 'Every course book appears twice — a fresh copy and a verified used copy from a senior.',
  },
  {
    icon: Sparkles,
    title: 'AI recommendations',
    copy: 'The AI Book Finder matches branch, semester and budget against the real catalogue.',
  },
  {
    icon: PackageCheck,
    title: 'Easy ordering',
    copy: 'Add to cart, checkout in one page, and track every order from pending to delivered.',
  },
  {
    icon: Users,
    title: 'Student marketplace',
    copy: 'List the books you no longer need. Every listing is reviewed by the BookNest team.',
  },
];

export default function WhyBookNest() {
  return (
    <section className="border-t border-border/60 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
            Why students choose us
          </p>
          <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">Why choose BookNest?</h2>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason) => (
            <div
              key={reason.title}
              className="rounded-2xl border border-border/70 bg-background p-5 transition hover:border-primary/20 hover:bg-white hover:shadow-[0_18px_36px_-30px_rgba(20,43,74,0.5)]"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/5 text-primary">
                <reason.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-[15px] font-bold text-primary">{reason.title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{reason.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
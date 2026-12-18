import { useLocation } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const PAGES = {
  about: {
    eyebrow: 'About us',
    title: 'A bookstore built around the student timetable',
    intro:
      'BookNest started as a college project with a simple observation: students pay full price for textbooks they need for one semester, then leave them on a shelf. BookNest connects both sides of that problem.',
    sections: [
      {
        heading: 'What BookNest does',
        body: 'We sell new academic titles, host a reviewed second-hand marketplace, and use an AI Book Finder to match a student’s branch, semester and budget against the real catalogue.',
      },
      {
        heading: 'How the marketplace stays trustworthy',
        body: 'Every used-book listing is submitted by a student and reviewed by the BookNest team before it becomes visible. Listings that do not meet our condition or accuracy standards are rejected.',
      },
      {
        heading: 'About this build',
        body: 'BookNest was built as a Generative AI practical project for a first-year B.Tech Artificial Intelligence and Data Science course. Catalogue prices, listings and seller details are sample demonstration data.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Talk to the BookNest team',
    intro:
      'Questions about an order, a listing or a textbook we do not stock yet? Reach out — this is a student project, so the team answers directly.',
    sections: [
      {
        heading: 'Customer support',
        body: 'Email support@booknest.in — include your order number (for example BN-24817) and we will trace it for you.',
      },
      {
        heading: 'Selling a book',
        body: 'List it from the Sell Your Book page. If a listing is rejected, the reason appears in your Student Dashboard.',
      },
      {
        heading: 'Campus desk',
        body: 'Library Block, Ground Floor, Monday to Saturday, 10:00 to 17:00.',
      },
    ],
  },
  privacy: {
    eyebrow: 'Privacy policy',
    title: 'What BookNest stores',
    intro:
      'This prototype stores only what it needs to fulfil an order and operate the marketplace.',
    sections: [
      {
        heading: 'Order details',
        body: 'Name, email, mobile number and delivery address are stored with your order so it can be delivered and tracked. They are visible to the BookNest admin team only.',
      },
      {
        heading: 'Listings',
        body: 'Seller name, email and phone number are shown on a used-book listing so a buyer can confirm the condition of the copy.',
      },
      {
        heading: 'Cart and wishlist',
        body: 'Your cart and wishlist are kept in your browser on this device. They are not shared with anyone.',
      },
      {
        heading: 'No payment data',
        body: 'Checkout in this prototype is simulated. BookNest never asks for card details and does not process real payments.',
      },
    ],
  },
  terms: {
    eyebrow: 'Terms of use',
    title: 'The short version',
    intro:
      'BookNest is a demonstration bookstore built for an academic project. Use it responsibly.',
    sections: [
      {
        heading: 'Sample catalogue',
        body: 'Books, prices and stock levels are sample data used to demonstrate the workflow. They are not a live commercial offer.',
      },
      {
        heading: 'Orders',
        body: 'Placing an order records it in the BookNest database and reduces the listed stock. Checkout is simulated and no money is collected.',
      },
      {
        heading: 'Listings',
        body: 'Do not submit a listing for a book you do not own. Listings that misrepresent condition may be removed by the admin team.',
      },
    ],
  },
};

const FAQS = [
  {
    q: 'Is the checkout real?',
    a: 'No. Checkout is simulated for this prototype. Your order is saved, stock is reduced and you get a tracking page, but no payment is taken and no card details are requested.',
  },
  {
    q: 'How does the AI Book Finder work?',
    a: 'It scores the live BookNest catalogue against your degree, branch, semester, subject, level and budget, then explains why each title matched. If the AI service is unavailable it falls back to a clearly labelled rule-based demo mode — it never invents a book.',
  },
  {
    q: 'Why is my used-book listing not visible yet?',
    a: 'Every listing needs admin approval. Once approved it appears on the Used Books page; if it is rejected, the reason shows in your Student Dashboard.',
  },
  {
    q: 'How do I find my orders?',
    a: 'Open My Orders and enter the email address you used at checkout. Every order placed with that email appears with its current status.',
  },
  {
    q: 'Can I buy a used book and a new book together?',
    a: 'Yes. Your cart can hold both, and the order total includes both copies.',
  },
];

export default function InfoPage() {
  const { pathname } = useLocation();
  const key = pathname.replace('/', '');
  const page = PAGES[key] ?? PAGES.about;
  const isFaq = key === 'faqs';

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
        {isFaq ? 'Help centre' : page.eyebrow}
      </p>
      <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
        {isFaq ? 'Frequently asked questions' : page.title}
      </h1>
      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
        {isFaq
          ? 'Everything about orders, listings and the AI Book Finder.'
          : page.intro}
      </p>

      {isFaq ? (
        <Accordion type="single" collapsible className="mt-8 rounded-2xl border border-border/70 bg-white px-5">
          {FAQS.map((faq, index) => (
            <AccordionItem key={faq.q} value={`faq-${index}`} className="border-border/60">
              <AccordionTrigger className="text-left text-sm font-semibold text-primary hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-[13px] leading-relaxed text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      ) : (
        <div className="mt-9 space-y-4">
          {page.sections.map((section) => (
            <section
              key={section.heading}
              className="rounded-2xl border border-border/70 bg-white p-6"
            >
              <h2 className="text-base font-bold text-primary">{section.heading}</h2>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
                {section.body}
              </p>
            </section>
          ))}

          {key === 'contact' && (
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { icon: Mail, label: 'support@booknest.in' },
                { icon: Phone, label: '+91 80 4000 1200' },
                { icon: MapPin, label: 'Library Block, Campus' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2.5 rounded-xl border border-border/70 bg-white px-4 py-3 text-[13px] text-slate-600"
                >
                  <item.icon className="h-4 w-4 text-primary" />
                  {item.label}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
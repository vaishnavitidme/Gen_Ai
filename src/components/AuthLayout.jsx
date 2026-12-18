import React from "react";
import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";

export default function AuthLayout({ title, subtitle, footer, children }) {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex min-h-screen flex-col items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-8 flex items-center justify-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-white">
              <BookOpen className="h-5 w-5" />
            </span>
            <span className="font-heading text-xl font-extrabold tracking-tight text-primary">
              Book<span className="text-accent">Nest</span>
            </span>
          </Link>

          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{title}</h1>
            {subtitle && <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>}
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            {children}
          </div>

          {footer && <p className="mt-6 text-center text-sm text-muted-foreground">{footer}</p>}

          <p className="mt-8 text-center text-[11px] text-muted-foreground">
            <Link to="/terms" className="hover:underline">Terms</Link>
            <span className="mx-1.5">·</span>
            <Link to="/privacy" className="hover:underline">Privacy</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
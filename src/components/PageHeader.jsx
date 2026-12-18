export default function PageHeader({ eyebrow, title, description, children }) {
  return (
    <div className="border-b border-border/60 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            {eyebrow && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                {eyebrow}
              </p>
            )}
            <h1 className="mt-2 text-2xl font-extrabold leading-tight sm:text-3xl">{title}</h1>
            {description && (
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
                {description}
              </p>
            )}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
type PagePlaceholderProps = {
  title: string;
  description: string;
};

export function PagePlaceholder({ title, description }: PagePlaceholderProps) {
  return (
    <main className="page-container flex flex-1 items-center justify-center py-16">
      <section className="w-full max-w-2xl rounded-xl border border-border bg-surface p-6 shadow-card">
        <h1 className="text-2xl font-semibold leading-8 text-text-primary">{title}</h1>
        <p className="mt-2 text-sm font-medium leading-5 text-text-secondary">
          {description}
        </p>
      </section>
    </main>
  );
}

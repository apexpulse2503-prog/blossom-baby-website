type SystemErrorPageProps = {
  status: 500 | 503;
  title: string;
  description: string;
  actionLabel: string;
  reference?: string;
  onRetry: () => void;
};

export default function SystemErrorPage({
  status,
  title,
  description,
  actionLabel,
  reference,
  onRetry,
}: SystemErrorPageProps) {
  return (
    <section className="min-h-[75vh] pt-40 pb-24 px-4 flex items-center bg-bg">
      <div className="max-w-3xl mx-auto text-center">
        <div className="section-tag mx-auto mb-6">{status}</div>
        <h1 className="font-serif text-5xl sm:text-6xl font-bold text-text-primary mb-5">
          {title}
        </h1>
        <p className="text-text-secondary text-lg mb-8">{description}</p>
        <button type="button" className="btn-primary" onClick={onRetry}>
          {actionLabel}
        </button>
        {reference && (
          <p className="text-text-muted text-xs mt-6" aria-label={reference}>
            {reference}
          </p>
        )}
      </div>
    </section>
  );
}

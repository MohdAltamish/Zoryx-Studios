export function SkipLink({ label = 'Skip to main content' }: { label?: string }) {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-gutter-md focus:left-gutter-md focus:z-[200] focus:inline-flex focus:items-center focus:px-gutter-lg focus:py-gutter-sm focus:rounded-full focus:bg-dark-surface focus:text-dark-primary focus:border focus:border-dark-outline focus:font-body focus:text-label-lg"
    >
      {label}
    </a>
  );
}

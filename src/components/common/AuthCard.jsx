function AuthCard({ icon: Icon, badge, title, subtitle, children }) {
  return (
    <section
      className="mx-auto w-full max-w-auth rounded-xl border border-border bg-card p-md shadow-2xl sm:p-lg"
      aria-labelledby="auth-card-title"
    >
      <header className="mb-xl text-center">
        {Icon && (
          <div className="mx-auto mb-md flex h-12 w-12 items-center justify-center rounded-lg bg-badge text-accent">
            <Icon className="text-2xl" aria-hidden="true" />
          </div>
        )}

        {badge && (
          <span className="inline-block rounded-md border border-badge-border bg-badge px-md py-xs text-xs font-medium text-accent">
            {badge}
          </span>
        )}

        <h1
          id="auth-card-title"
          className="mt-md text-2xl font-bold text-foreground"
        >
          {title}
        </h1>

        {subtitle && (
          <p className="mt-sm text-sm leading-relaxed text-muted">
            {subtitle}
          </p>
        )}
      </header>

      <div className="w-full">
        {children}
      </div>
    </section>
  );
}

export default AuthCard;
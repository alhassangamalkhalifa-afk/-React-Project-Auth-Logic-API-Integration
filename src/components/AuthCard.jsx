function AuthCard({ icon: Icon, badge, title, subtitle, children }) {
  return (
    <section className="flex w-full max-w-auth flex-col items-center gap-lg text-center">
      <div className="flex flex-col items-center gap-sm">
        <span className="flex items-center gap-xs rounded-full border border-badge-border bg-badge px-sm py-xs text-xs text-accent">
          <Icon />
          {badge}
        </span>
        <h1 className="text-2xl font-bold text-foreground">{title}</h1>
        <p className="text-sm text-muted">{subtitle}</p>
      </div>

      <div className="flex w-full flex-col gap-md rounded-lg border border-border bg-card p-lg text-left">
        {children}
      </div>
    </section>
  );
}

export default AuthCard;

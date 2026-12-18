function InfoBar({ icon: Icon, email, children }) {
  return (
    <div className="flex w-full min-w-0 items-center justify-between gap-sm rounded-md border border-border bg-field px-md py-sm text-xs text-foreground">
      <div className="flex min-w-0 items-center gap-sm">
        {Icon && (
          <Icon
            className="shrink-0 text-accent"
            aria-hidden="true"
          />
        )}

        <span className="truncate">
          {email}
        </span>
      </div>

      {children && (
        <div className="shrink-0">
          {children}
        </div>
      )}
    </div>
  );
}

export default InfoBar;
function InfoBar({ icon: Icon, email, children }) {
  return (
    <div className="flex items-center justify-between rounded-md border border-border bg-field px-md py-sm text-xs text-foreground">
      <span className="flex items-center gap-sm">
        <Icon className="text-accent" />
        {email}
      </span>
      {children}
    </div>
  );
}

export default InfoBar;

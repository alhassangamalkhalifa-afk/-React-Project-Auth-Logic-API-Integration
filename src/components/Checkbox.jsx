function Checkbox({ children, ...rest }) {
  return (
    <label className="flex cursor-pointer items-center gap-sm text-xs text-muted">
      <input type="checkbox" className="accent-accent" {...rest} />
      {children}
    </label>
  );
}

export default Checkbox;

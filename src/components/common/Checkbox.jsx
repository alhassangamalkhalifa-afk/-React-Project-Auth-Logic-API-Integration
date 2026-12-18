function Checkbox({ children, ...rest }) {
  return (
    <label className="flex w-fit cursor-pointer items-center gap-sm text-xs text-muted">
      <input
        type="checkbox"
        className="size-4 shrink-0 cursor-pointer accent-accent"
        {...rest}
      />

      <span className="leading-relaxed">
        {children}
      </span>
    </label>
  );
}

export default Checkbox;
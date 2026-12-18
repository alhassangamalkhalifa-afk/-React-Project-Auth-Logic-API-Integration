function Button({
  icon: Icon,
  children,
  variant = "primary",
  type = "button",
  disabled = false,
  ...rest
}) {
  const variants = {
    primary:
      "bg-primary text-on-primary hover:opacity-90",

    outline:
      "border border-border bg-field text-foreground hover:border-accent",
  };

  const selectedVariant = variants[variant] || variants.primary;

  return (
    <button
      type={type}
      disabled={disabled}
      className={`
        flex w-full cursor-pointer items-center justify-center gap-sm
        rounded-md px-md py-sm text-sm font-semibold
        transition-all duration-200
        focus-visible:outline-2 focus-visible:outline-offset-2
        focus-visible:outline-accent
        disabled:cursor-not-allowed disabled:opacity-50
        ${selectedVariant}
      `}
      {...rest}
    >
      {Icon && <Icon aria-hidden="true" />}
      {children}
    </button>
  );
}

export default Button;
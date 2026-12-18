function Button({ icon: Icon, children, variant = "primary", type = "button", ...rest }) {
  const variants = {
    primary: "bg-primary text-on-primary",
    outline: "border border-border bg-field text-foreground",
  };

  return (
    <button
      type={type}
      className={`flex w-full cursor-pointer items-center justify-center gap-sm rounded-md py-sm text-sm font-semibold ${variants[variant]}`}
      {...rest}
    >
      {Icon && <Icon />}
      {children}
    </button>
  );
}

export default Button;

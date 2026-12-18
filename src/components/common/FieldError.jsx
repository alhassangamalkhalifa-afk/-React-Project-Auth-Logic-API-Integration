function FieldError({ children, className = "" }) {
  if (!children) return null;

  return <p className={`text-xs text-error ${className}`}>{children}</p>;
}

export default FieldError;

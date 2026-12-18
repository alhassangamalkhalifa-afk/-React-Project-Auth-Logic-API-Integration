function Alert({ type = "error", children }) {
  if (!children) return null;

  const types = {
    error: "border-error text-error",
    success: "border-success text-success",
  };

  return (
    <p
      role={type === "error" ? "alert" : "status"}
      className={`rounded-md border bg-field px-md py-sm text-sm ${types[type]}`}
    >
      {children}
    </p>
  );
}

export default Alert;

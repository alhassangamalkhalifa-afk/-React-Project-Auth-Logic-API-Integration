import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

function Input({
  label,
  icon: Icon,
  type = "text",
  labelRight,
  ...rest
}) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  const inputType =
    isPassword && showPassword ? "text" : type;

  return (
    <div className="flex w-full flex-col gap-xs">
      <div className="flex items-center justify-between gap-sm">
        {label && (
          <label
            htmlFor={rest.id || rest.name}
            className="text-xs font-semibold uppercase text-muted"
          >
            {label}
          </label>
        )}

        {labelRight}
      </div>

      <div className="flex min-h-11 w-full items-center gap-sm rounded-md border border-border bg-field px-md py-sm transition-colors focus-within:border-accent">
        {Icon && (
          <Icon
            className="shrink-0 text-muted"
            aria-hidden="true"
          />
        )}

        <input
          {...rest}
          id={rest.id || rest.name}
          type={inputType}
          className="min-w-0 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="shrink-0 cursor-pointer text-muted transition-colors hover:text-foreground"
            aria-label={
              showPassword ? "Hide password" : "Show password"
            }
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </button>
        )}
      </div>
    </div>
  );
}

export default Input;
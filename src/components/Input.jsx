import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

function Input({ label, icon: Icon, type = "text", labelRight, ...rest }) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="flex flex-col gap-xs">
      <div className="flex items-center justify-between">
        <label htmlFor={rest.name} className="text-xs font-semibold uppercase text-muted">
          {label}
        </label>
        {labelRight}
      </div>

      <div className="flex items-center gap-sm rounded-md border border-border bg-field px-md py-sm focus-within:border-accent">
        {Icon && <Icon className="text-muted" />}
        <input
          id={rest.name}
          type={isPassword && showPassword ? "text" : type}
          className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="cursor-pointer text-muted"
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </button>
        )}
      </div>
    </div>
  );
}

export default Input;

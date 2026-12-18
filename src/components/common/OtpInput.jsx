import { useRef } from "react";

function OtpInput({ value, onChange }) {
  const inputs = useRef([]);

  const handleChange = (e, index) => {
    const digit = e.target.value.replace(/\D/g, "").slice(-1);

    const newValue = [...value];
    newValue[index] = digit;

    onChange(newValue);

    if (digit && index < value.length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !value[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowLeft" && index > 0) {
      inputs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowRight" && index < value.length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();

    const pastedValue = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, value.length);

    if (!pastedValue) return;

    const newValue = Array(value.length).fill("");

    pastedValue.split("").forEach((digit, index) => {
      newValue[index] = digit;
    });

    onChange(newValue);

    const nextIndex = Math.min(
      pastedValue.length,
      value.length - 1
    );

    inputs.current[nextIndex]?.focus();
  };

  return (
    <div className="flex w-full justify-between gap-sm">
      {value.map((digit, index) => (
        <input
          key={index}
          ref={(el) => {
            inputs.current[index] = el;
          }}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          onPaste={handlePaste}
          autoComplete={index === 0 ? "one-time-code" : "off"}
          aria-label={`Verification code digit ${index + 1}`}
          className="size-otp min-w-0 rounded-md border border-border bg-field text-center text-lg text-foreground outline-none transition-colors focus:border-accent"
        />
      ))}
    </div>
  );
}

export default OtpInput;
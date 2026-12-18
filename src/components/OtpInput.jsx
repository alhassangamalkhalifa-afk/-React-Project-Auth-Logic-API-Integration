import { useRef } from "react";

function OtpInput({ value, onChange }) {
  const inputs = useRef([]);

  const handleChange = (e, index) => {
    const digit = e.target.value.replace(/\D/g, "").slice(-1);
    const newValue = [...value];
    newValue[index] = digit;
    onChange(newValue);

    if (digit && index < value.length - 1) inputs.current[index + 1].focus();
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !value[index] && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  return (
    <div className="flex justify-center gap-md">
      {value.map((digit, index) => (
        <input
          key={index}
          ref={(el) => (inputs.current[index] = el)}
          value={digit}
          maxLength={1}
          inputMode="numeric"
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          className="size-otp min-w-0 rounded-md border border-border bg-field text-center text-lg text-foreground outline-none focus:border-accent"
        />
      ))}
    </div>
  );
}

export default OtpInput;

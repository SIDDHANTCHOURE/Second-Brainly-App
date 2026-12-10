import { useRef, type ChangeEvent, type ClipboardEvent, type KeyboardEvent } from "react";

interface OtpInputProps {
  length?: number;
  value?: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export default function OtpInput({
  length = 6,
  value = "",
  onChange,
  disabled = false,
}: OtpInputProps) {
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from({ length }, (_, index) => value[index] || "");

  const focusBox = (index: number) => {
    const input = inputsRef.current[index];
    input?.focus();
    input?.select();
  };

  const update = (index: number, character: string) => {
    const next = [...digits];
    next[index] = character;
    onChange(next.join(""));
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>, index: number) => {
    const entered = event.currentTarget.value
      .replace(/\D/g, "")
      .slice(0, length - index);
    if (!entered) return;

    const next = [...digits];
    entered.split("").forEach((character, offset) => {
      next[index + offset] = character;
    });
    onChange(next.join(""));
    focusBox(Math.min(index + entered.length, length - 1));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (event.key === "Backspace") {
      event.preventDefault();
      if (digits[index]) {
        update(index, "");
      } else if (index > 0) {
        update(index - 1, "");
        focusBox(index - 1);
      }
    } else if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      focusBox(index - 1);
    } else if (event.key === "ArrowRight" && index < length - 1) {
      event.preventDefault();
      focusBox(index + 1);
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pasted = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length);
    if (!pasted) return;

    onChange(pasted);
    focusBox(Math.min(pasted.length, length - 1));
  };

  return (
    <div className="mb-4 flex justify-between gap-2 sm:gap-3">
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(element) => {
            inputsRef.current[index] = element;
          }}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          maxLength={index === 0 ? length : 1}
          value={digit}
          disabled={disabled}
          aria-label={`Digit ${index + 1} of ${length}`}
          onChange={(event) => handleChange(event, index)}
          onKeyDown={(event) => handleKeyDown(event, index)}
          onPaste={handlePaste}
          onFocus={(event) => event.currentTarget.select()}
          className="h-14 min-w-0 max-w-14 flex-1 rounded-lg border border-gray-300 bg-white text-center text-xl font-semibold text-gray-900 outline-none transition focus:border-gray-500 focus:ring-0 disabled:bg-gray-100"
        />
      ))}
    </div>
  );
}

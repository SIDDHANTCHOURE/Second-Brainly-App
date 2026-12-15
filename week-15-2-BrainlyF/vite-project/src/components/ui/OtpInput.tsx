
import { useRef } from "react";
import type {
  ChangeEvent,
  ClipboardEvent,
  KeyboardEvent,
} from "react";

// Define component props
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

  // Store references to all OTP input boxes
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  // Create an array for OTP digits
  const digits: string[] = [];

  for (let i = 0; i < length; i++) {
    digits.push(value[i] || "");
  }

  // ==========================================
  // STEP 1: FOCUS AN INPUT BOX
  // ==========================================

  function focusBox(index: number) {

    const input = inputsRef.current[index];

    if (input) {
      input.focus();
      input.select();
    }
  }

  // ==========================================
  // STEP 2: UPDATE A SINGLE DIGIT
  // ==========================================

  function updateDigit(index: number, character: string) {

    const newDigits = [...digits];

    newDigits[index] = character;

    onChange(newDigits.join(""));
  }

  // ==========================================
  // STEP 3: HANDLE USER INPUT
  // ==========================================

  function handleChange(
    event: ChangeEvent<HTMLInputElement>,
    index: number
  ) {

    // Allow only numbers
    const enteredValue = event.currentTarget.value
      .replace(/\D/g, "")
      .slice(0, length - index);

    if (enteredValue === "") {
      return;
    }

    // Copy existing digits
    const newDigits = [...digits];

    // Update OTP digits
    for (let i = 0; i < enteredValue.length; i++) {
      newDigits[index + i] = enteredValue[i];
    }

    // Send updated OTP to parent component
    onChange(newDigits.join(""));

    // Move focus to the next input box
    const nextIndex = Math.min(
      index + enteredValue.length,
      length - 1
    );

    focusBox(nextIndex);
  }

  // ==========================================
  // STEP 4: HANDLE KEYBOARD BUTTONS
  // ==========================================

  function handleKeyDown(
    event: KeyboardEvent<HTMLInputElement>,
    index: number
  ) {

    // Handle Backspace
    if (event.key === "Backspace") {

      event.preventDefault();

      if (digits[index]) {

        updateDigit(index, "");

      } else if (index > 0) {

        updateDigit(index - 1, "");
        focusBox(index - 1);
      }

      return;
    }

    // Move to previous input
    if (event.key === "ArrowLeft" && index > 0) {

      event.preventDefault();
      focusBox(index - 1);
    }

    // Move to next input
    if (event.key === "ArrowRight" && index < length - 1) {

      event.preventDefault();
      focusBox(index + 1);
    }
  }

  // ==========================================
  // STEP 5: HANDLE PASTED OTP
  // ==========================================

  function handlePaste(
    event: ClipboardEvent<HTMLInputElement>
  ) {

    event.preventDefault();

    // Get copied text
    const copiedText = event.clipboardData.getData("text");

    // Remove non-numeric characters
    const pastedOtp = copiedText
      .replace(/\D/g, "")
      .slice(0, length);

    if (pastedOtp === "") {
      return;
    }

    // Update OTP
    onChange(pastedOtp);

    // Focus the next available input
    const nextIndex = Math.min(
      pastedOtp.length,
      length - 1
    );

    focusBox(nextIndex);
  }

  // ==========================================
  // STEP 6: DISPLAY OTP INPUT BOXES
  // ==========================================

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

          autoComplete={
            index === 0 ? "one-time-code" : "off"
          }

          maxLength={index === 0 ? length : 1}

          value={digit}
          disabled={disabled}

          aria-label={`Digit ${index + 1} of ${length}`}

          onChange={(event) => handleChange(event, index)}

          onKeyDown={(event) => handleKeyDown(event, index)}

          onPaste={handlePaste}

          onFocus={(event) => {
            event.currentTarget.select();
          }}

          className="h-14 min-w-0 max-w-14 flex-1 rounded-lg border border-gray-300 bg-white text-center text-xl font-semibold text-gray-900 outline-none transition focus:border-gray-500 focus:ring-0 disabled:bg-gray-100"
        />

      ))}

    </div>
  );
}

/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React, {
  useRef,
  useState,
  useEffect,
  KeyboardEvent,
  ChangeEvent,
  useCallback,
} from "react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";

interface PinInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  length?: number;
  onChange?: (value: string, event?: ChangeEvent<HTMLInputElement>) => void;
  onComplete?: (value: string) => void;
  type?: "text" | "number";
  mask?: boolean;
  className?: string;
  inputClassName?: string;
  autoFocus?: boolean;
  value?: string;
  disabled?: boolean;
}

export const PinInput = ({
  length = 4,
  onChange,
  onComplete,
  type = "text",
  mask = false,
  className,
  inputClassName,
  autoFocus = false,
  value: controlledValue,
  disabled = false,
  ...props
}: PinInputProps) => {
  const [values, setValues] = useState<string[]>(Array(length).fill(""));
  const [focused, setFocused] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>(
    Array(length).fill(null)
  );

  useEffect(() => {
    if (controlledValue !== undefined) {
      const valueArray = controlledValue.split("").slice(0, length);
      setValues(valueArray.concat(Array(length - valueArray.length).fill("")));
    }
  }, [controlledValue, length]);

  useEffect(() => {
    if (autoFocus && inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, [autoFocus]);

  const handleChange = (index: number, e: ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;

    const value = e.target.value;
    const newValue = type === "number" ? value.replace(/\D/g, "") : value;
    const newValues = [...values];
    newValues[index] = newValue;

    setValues(newValues);
    const combinedValue = newValues.join("");
    onChange?.(combinedValue, e);

    if (newValue && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    if (newValues.every((v) => v !== "")) {
      onComplete?.(combinedValue);
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;

    if (e.key === "Backspace" && !values[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    if (disabled) return;

    e.preventDefault();
    const pastedData = e.clipboardData.getData("text");
    const pastedArray =
      type === "number"
        ? pastedData.replace(/\D/g, "").split("")
        : pastedData.split("");

    const newValues = [...values];
    for (let i = 0; i < length; i++) {
      if (pastedArray[i]) {
        newValues[i] = pastedArray[i];
      }
    }

    setValues(newValues);
    const combinedValue = newValues.join("");
    onChange?.(combinedValue);
  };

  const setInputRef = useCallback((index: number) => {
    return (el: HTMLInputElement | null) => {
      inputRefs.current[index] = el;
    };
  }, []);

  return (
    <div
      className={cn("flex justify-between gap-2 ", className)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      {values.map((value, index) => (
        <Input
          autoComplete="nope"
          key={index}
          ref={setInputRef(index)}
          type={mask ? "password" : type}
          inputMode={type === "number" ? "numeric" : "text"}
          pattern={type === "number" ? "[0-9]*" : undefined}
          maxLength={1}
          value={value}
          disabled={disabled}
          onChange={(e) => handleChange(index, e)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={handlePaste}
          className={cn(
            "w-14 h-14 text-center text-[16px] focus:border-blue-600 border rounded-[8px]",
            inputClassName
          )}
          aria-label={`PIN input ${index + 1} of ${length}`}
          {...props}
        />
      ))}
    </div>
  );
};

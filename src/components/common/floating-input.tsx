"use client";

import { useId, useState } from "react";
import type { ChangeEvent, ComponentProps, FocusEvent } from "react";
import { cn } from "@/lib/utils";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

type FloatingInputProps = Omit<
  ComponentProps<typeof Input>,
  "defaultValue" | "id" | "onChange" | "value"
> & {
  defaultValue?: string;
  id?: string;
  label: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  value?: string;
};

export default function FloatingInput({
  className,
  defaultValue,
  id,
  label,
  onBlur,
  onChange,
  onFocus,
  value,
  ...props
}: FloatingInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const [uncontrolledValue, setUncontrolledValue] = useState(
    defaultValue ?? "",
  );
  const [isFocused, setIsFocused] = useState(false);
  const currentValue = value ?? uncontrolledValue;
  const isLabelFloating = isFocused || currentValue !== "";

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (value === undefined) {
      setUncontrolledValue(event.target.value);
    }
    onChange?.(event);
  };

  const handleFocus = (event: FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    onFocus?.(event);
  };

  const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);
    onBlur?.(event);
  };

  return (
    <div className="relative h-10 w-full min-w-0 rounded-xl border border-border bg-input/50 transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/30">
      <Input
        {...props}
        id={inputId}
        type={props.type ?? "text"}
        value={currentValue}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        autoComplete={props.autoComplete ?? "off"}
        className={cn(
          "peer h-full border-0 bg-transparent pt-3 text-sm shadow-none focus-visible:border-transparent focus-visible:ring-0",
          className,
        )}
      />
      <Label
        htmlFor={inputId}
        className={`pointer-events-none absolute left-3 z-10 leading-none text-muted-foreground transition-all ${
          isLabelFloating
            ? "top-1 text-[10px]"
            : "top-1/2 -translate-y-1/2 text-sm"
        }`}
      >
        {label}
      </Label>
    </div>
  );
}

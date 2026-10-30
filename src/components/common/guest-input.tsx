"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

export default function GuestInput() {
  const [guestCount, setGuestCount] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const isLabelFloating = isFocused || guestCount !== "";

  const adjustGuestCount = (amount: number) => {
    const currentCount = Number(guestCount);
    const count = Number.isFinite(currentCount) ? currentCount : 1;
    setGuestCount(String(Math.max(1, count + amount)));
  };

  return (
    <div className="relative w-full h-10 min-w-0 rounded-xl border border-border bg-input/50 transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/30 ">
      <Input
        id="guest-count"
        type="number"
        min={1}
        step={1}
        value={guestCount}
        onChange={(event) => setGuestCount(event.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        autoComplete="off"
        className="peer h-full appearance-textfield border-0 bg-transparent pt-3 text-sm shadow-none focus-visible:border-transparent focus-visible:ring-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      <Label
        htmlFor="guest-count"
        className={`pointer-events-none absolute left-3 z-10 leading-none text-muted-foreground transition-all ${
          isLabelFloating
            ? "top-1 text-[10px]"
            : "top-1/2 -translate-y-1/2 text-sm"
        }`}
      >
        Guest(s)
      </Label>
      <div className="absolute inset-y-0 right-1 z-10 flex items-center">
        <button
          type="button"
          aria-label="Remove one guest"
          onClick={() => adjustGuestCount(-1)}
          className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:border hover:text-foreground disabled:cursor-not-allowed "
        >
          <Minus className="size-3.5" />
        </button>
        <button
          type="button"
          aria-label="Add one guest"
          onClick={() => adjustGuestCount(1)}
          className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:border hover:text-foreground"
        >
          <Plus className="size-3.5" />
        </button>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { ArrowRightIcon } from "./icons";

export default function SearchBar({
  placeholder = "Find location near",
  value: controlledValue,
  onChange,
  onSearch,
}: {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
}) {
  const [internalValue, setInternalValue] = useState("");
  const value = controlledValue ?? internalValue;

  const updateValue = (next: string) => {
    if (controlledValue === undefined) {
      setInternalValue(next);
    }
    onChange?.(next);
  };

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch?.(value.trim());
      }}
      className="mx-auto flex w-full max-w-[600px] items-center gap-2 rounded-[4px] bg-white p-[5px] shadow-[0_14px_34px_-18px_rgba(0,0,0,0.5)] focus-within:ring-2 focus-within:ring-white/70"
    >
      <label htmlFor="location-search" className="sr-only">
        {placeholder}
      </label>
      <input
        id="location-search"
        type="search"
        value={value}
        onChange={(event) => updateValue(event.target.value)}
        placeholder={placeholder}
        className="h-11 min-w-0 flex-1 bg-transparent px-4 text-[15px] text-ink outline-none placeholder:text-[#8a8f98]"
      />
      <button
        type="submit"
        className="inline-flex h-11 shrink-0 items-center gap-2 rounded-[3px] bg-ink px-6 text-[14px] font-semibold text-white transition-colors hover:bg-brand"
      >
        Search
        <ArrowRightIcon className="h-3.5 w-3.5" />
      </button>
    </form>
  );
}

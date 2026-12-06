"use client";

import { Search, X } from "lucide-react";
import { useId, useRef } from "react";
import { Icon } from "./primitives";

export function SearchInput({
  label, value, onValueChange, placeholder, name, disabled,
}: {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  name?: string;
  disabled?: boolean;
}) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);

  const clear = () => {
    onValueChange("");
    input.current?.focus({ preventScroll: true });
  };

  return (
    <div className="dex2-search">
      <label htmlFor={id} className="dex2-navigation">{label}</label>
      <div className="dex2-search-row">
        <div className="dex2-search-wrap">
          <Icon><Search /></Icon>
          <input
            id={id}
            ref={input}
            type="search"
            name={name}
            className="dex2-search-field"
            value={value}
            onChange={(event) => onValueChange(event.target.value)}
            placeholder={placeholder}
            disabled={disabled}
          />
        </div>
        <button className="dex2-search-clear dex2-button" type="button" onClick={clear} hidden={disabled || !value}>
          <Icon><X /></Icon> Clear
        </button>
      </div>
    </div>
  );
}

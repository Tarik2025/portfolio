import type { InputHTMLAttributes } from "react";

export interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "type"> {
  id: string;
  label: string;
}

export function SearchInput({ id, label, ...inputProps }: SearchInputProps) {
  return (
    <>
      <label htmlFor={id} className="sr-only">{label}</label>
      <input {...inputProps} id={id} type="search" />
    </>
  );
}

"use client";

import { useId } from "react";

const inputCls =
  "w-full rounded-2xl border bg-cream px-4 py-3.5 text-[1.02rem] outline-none transition placeholder:text-ink-soft/60 focus:border-ink focus:bg-white";

export function Field({
  label,
  name,
  error,
  hint,
  optional,
  className = "",
  ...props
}: {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  optional?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  const msgId = `${id}-msg`;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-sm font-medium">
        {label}
        {optional && <span className="text-xs font-normal text-ink-soft">optional</span>}
      </label>
      <input
        id={id}
        name={name}
        aria-invalid={!!error || undefined}
        aria-describedby={error || hint ? msgId : undefined}
        className={`${inputCls} ${error ? "border-berry" : "border-line"}`}
        {...props}
      />
      {(error || hint) && (
        <p id={msgId} className={`mt-1.5 text-sm ${error ? "text-berry" : "text-ink-soft"}`}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
}

export function TextArea({
  label,
  name,
  ...props
}: { label: string; name: string } & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-sm font-medium">
        {label}
        <span className="text-xs font-normal text-ink-soft">optional</span>
      </label>
      <textarea id={id} name={name} rows={3} className={`${inputCls} resize-none border-line`} {...props} />
    </div>
  );
}

export function Section({
  n,
  title,
  aside,
  children,
}: {
  n: string;
  title: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="min-w-0 rounded-[2rem] border border-line bg-paper/60 p-5 sm:p-8">
      <legend className="sr-only">{title}</legend>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <h2 className="flex items-baseline gap-3 font-display text-2xl sm:text-3xl">
          <span className="text-base text-mango">{n}</span>
          {title}
        </h2>
        {aside}
      </div>
      {children}
    </fieldset>
  );
}

export function Choice({
  name,
  value,
  checked,
  onChange,
  disabled,
  title,
  detail,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  disabled?: boolean;
  title: string;
  detail?: string;
}) {
  return (
    <label
      className={`relative flex min-h-14 cursor-pointer flex-col justify-center rounded-2xl border px-3 py-3 transition sm:px-4 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-mango ${
        checked ? "border-ink bg-ink text-paper" : "border-line bg-cream hover:border-ink"
      } ${disabled ? "pointer-events-none opacity-40" : ""}`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={() => onChange(value)}
        className="sr-only"
      />
      <span className="font-medium">{title}</span>
      {detail && (
        <span className={`text-sm ${checked ? "text-paper/70" : "text-ink-soft"}`}>{detail}</span>
      )}
    </label>
  );
}

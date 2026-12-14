import { useId, type InputHTMLAttributes } from "react";

const control =
  "w-full rounded-control border bg-surface px-4 py-3 font-ui text-button placeholder:text-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const states = {
  default: "border-line-field text-text hover:border-line-field-hover",
  error: "border-danger text-text",
  disabled: "cursor-not-allowed border-line text-text-muted",
};

type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  /** Підпис над полем. */
  label: string;
  /** Показує помилку: межа `danger`, під полем іконка й текст. */
  error?: boolean;
  /** Текст помилки. Видно, лише коли `error` увімкнено. */
  errorText?: string;
};

/** Текстове поле форми з підписом. */
export function FormField({
  label,
  error = false,
  errorText = "Перевірте це поле.",
  disabled = false,
  type = "text",
  id,
  className,
  "aria-describedby": describedBy,
  ...props
}: FormFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  // Вимкнене поле виправити не можна, тому помилку на ньому не показуємо.
  const invalid = error && !disabled;
  const state = disabled ? "disabled" : invalid ? "error" : "default";

  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={inputId} className={`font-ui text-button ${disabled ? "text-text-muted" : "text-text"}`}>
        {label}
      </label>
      <input
        {...props}
        id={inputId}
        type={type}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        aria-describedby={[describedBy, invalid && errorId].filter(Boolean).join(" ") || undefined}
        className={[control, states[state], className].filter(Boolean).join(" ")}
      />
      {invalid && (
        <p id={errorId} className="flex items-start gap-2 font-ui text-button text-danger">
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="size-4 shrink-0"
          >
            <circle cx="8" cy="8" r="7" />
            <path d="M8 4.5v4M8 11.5v.01" />
          </svg>
          <span>{errorText}</span>
        </p>
      )}
    </div>
  );
}

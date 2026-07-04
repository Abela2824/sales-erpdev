import { type FieldError, type UseFormRegisterReturn } from "react-hook-form";
import { cn } from "@/lib/utils";

interface FormFieldProps {
  label: string;
  error?: FieldError;
  required?: boolean;
  registration: UseFormRegisterReturn;
  type?: string;
  placeholder?: string;
  defaultValue?: string;
  textarea?: boolean;
  description?: string;
}

export function FormField({
  label,
  error,
  required,
  registration,
  type = "text",
  placeholder,
  defaultValue,
  textarea,
  description,
}: FormFieldProps) {
  const inputClasses = cn(
    "flex h-9 w-full rounded-lg border bg-white px-3 py-2 text-sm",
    "placeholder:text-slate-400",
    "focus:outline-none focus:ring-2 focus:ring-offset-0",
    "disabled:cursor-not-allowed disabled:opacity-50",
    error
      ? "border-red-300 focus:ring-red-400"
      : "border-slate-200 focus:ring-slate-400"
  );

  const textareaClasses = cn(
    "flex min-h-[80px] w-full rounded-lg border bg-white px-3 py-2 text-sm",
    "placeholder:text-slate-400",
    "focus:outline-none focus:ring-2 focus:ring-offset-0",
    error
      ? "border-red-300 focus:ring-red-400"
      : "border-slate-200 focus:ring-slate-400"
  );

  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-slate-700">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {textarea ? (
        <textarea
          {...registration}
          className={textareaClasses}
          placeholder={placeholder}
          defaultValue={defaultValue}
        />
      ) : (
        <input
          {...registration}
          type={type}
          className={inputClasses}
          placeholder={placeholder}
          defaultValue={defaultValue}
        />
      )}
      {error && (
        <p className="text-xs text-red-500 mt-1">{error.message}</p>
      )}
      {description && !error && (
        <p className="text-xs text-slate-400 mt-0.5">{description}</p>
      )}
    </div>
  );
}

export default function Input({
  as: Element = "input",
  label,
  id,
  error,
  compact = false,
  className = "",
  children,
  ...props
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={`${compact ? "text-[11px]" : "text-sm"} font-semibold text-slate-700`}>
        {label}
      </label>
      <Element
        id={id}
        aria-invalid={error ? "true" : "false"}
        className={`${compact ? "min-h-0 h-[34px] rounded-md px-2 text-xs" : "min-h-11 rounded-lg px-3 text-base"} w-full border bg-white
text-slate-900 outline-none placeholder:text-slate-400
focus:border-brand-600 focus:ring-2 focus:ring-brand-100 ${
          error ? "border-red-500" : "border-slate-300"
        } ${className}`}
        {...props}
      >
        {children}
      </Element>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

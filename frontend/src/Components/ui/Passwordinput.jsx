import { useState } from "react";
import Input from "./Input";

export default function PasswordInput({ showToggle = true, leadingIcon = false, ...props }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="flex flex-col gap-2">
      <div className="relative">
        <Input {...props} type={visible ? "text" : "password"} />
        {leadingIcon && <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="pointer-events-none absolute left-3 top-[42px] h-4 w-4 -translate-y-1/2 text-slate-400" stroke="currentColor" strokeWidth="1.8"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>}
        {showToggle && <button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? "Hide password" : "Show password"} className="absolute right-3 top-[42px] -translate-y-1/2 text-slate-400"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8"><path d="M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.5"/></svg></button>}
      </div>
      {showToggle && (
        <label className="flex items-center gap-2 text-sm text-slate-600">
          <input
            type="checkbox"
            checked={visible}
            onChange={() => setVisible(!visible)}
            className="h-4 w-4 accent-brand-600"
          />
          Show password
        </label>
      )}
    </div>
  );
}

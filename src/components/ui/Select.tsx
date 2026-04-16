import { forwardRef } from 'react';
import { cn } from '../../lib/utils';
import { CaretDown } from '@phosphor-icons/react';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: { value: string; label: string }[];
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, options, error, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-2 w-full">
        <label className="text-sm font-medium text-slate-700">{label}</label>
        <div className="relative">
          <select
            ref={ref}
            className={cn(
              'h-12 w-full appearance-none rounded-xl border border-slate-200 bg-white/50 px-4 pr-10 text-base text-slate-900 transition-all focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 liquid-glass shadow-sm disabled:opacity-50 empty:text-slate-400',
              error && 'border-red-500 focus:border-red-500 focus:ring-red-500/10',
              className
            )}
            {...props}
          >
            <option value="" disabled className="text-slate-400">Select an option</option>
            {options.map((opt) => (
              <option key={opt.value} value={opt.value} className="text-slate-800">
                {opt.label}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
            <CaretDown weight="bold" />
          </div>
        </div>
        {error && <span className="text-sm text-red-500">{error}</span>}
      </div>
    );
  }
);
Select.displayName = 'Select';

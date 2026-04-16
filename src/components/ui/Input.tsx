import { forwardRef } from 'react';
import { cn } from '../../lib/utils';
import { Info } from '@phosphor-icons/react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  tooltip?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, tooltip, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-2 w-full">
        <label className="text-sm font-medium text-slate-700 flex items-center gap-1.5">
          {label}
          {tooltip && (
            <div className="group relative flex items-center">
              <Info className="w-4 h-4 text-slate-400 hover:text-slate-600 transition-colors" />
              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-xs bg-slate-900 text-white text-xs p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                {tooltip}
              </span>
            </div>
          )}
        </label>
        <input
          ref={ref}
          className={cn(
            'h-12 w-full rounded-xl border border-slate-200 bg-white/50 px-4 text-base text-slate-900 transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 liquid-glass shadow-sm',
            error && 'border-red-500 focus:border-red-500 focus:ring-red-500/10',
            className
          )}
          {...props}
        />
        {error && <span className="text-sm text-red-500">{error}</span>}
      </div>
    );
  }
);
Input.displayName = 'Input';

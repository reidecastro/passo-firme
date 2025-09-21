
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
}

// Fix: Wrap the component with React.forwardRef to allow passing a ref to the underlying input element.
const Input = React.forwardRef<HTMLInputElement, InputProps>(({ icon, ...props }, ref) => {
  return (
    <div className="relative">
      {icon && (
        <span className="absolute inset-y-0 left-0 flex items-center pl-3">
          {icon}
        </span>
      )}
      <input
        {...props}
        ref={ref}
        className={`w-full py-3 pr-4 rounded-lg border border-slate-300 bg-slate-50 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
          icon ? 'pl-10' : 'pl-4'
        }`}
      />
    </div>
  );
});

Input.displayName = 'Input';

export default Input;

import type { InputHTMLAttributes } from "react";

interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  title: string;
  description: string;
}

/** Row with a title, helper text and an iOS-style switch. */
export function Toggle({ title, description, ...props }: ToggleProps) {
  return (
    <label className="flex cursor-pointer items-center justify-between rounded-xl p-3 transition-all hover:bg-gray-50">
      <div>
        <p className="text-sm font-medium text-gray-900">{title}</p>
        <p className="text-xs text-gray-500">{description}</p>
      </div>
      <div className="relative">
        <input type="checkbox" className="peer sr-only" {...props} />
        <div className="h-6 w-11 rounded-full bg-gray-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:bg-brand-600 peer-checked:after:translate-x-full peer-focus:ring-4 peer-focus:ring-brand-100" />
      </div>
    </label>
  );
}


import React from 'react'
export function Button({ className = "", variant = "default", size = "md", ...props }) {
  const base = "inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-lg";
  const sizes = { sm:"h-8 px-3 text-sm", md:"h-10 px-4", lg:"h-11 px-6 text-base" };
  const variants = {
    default: "bg-slate-900 text-white hover:bg-slate-800 focus:ring-slate-400",
    outline: "border border-slate-300 hover:bg-slate-50 focus:ring-slate-300"
  };
  return <button className={[base, sizes[size]||sizes.md, variants[variant]||variants.default, className].join(" ")} {...props} />;
}

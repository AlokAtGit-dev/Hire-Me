
import React from 'react'
export function Input({ className = "", ...props }) {
  return <input className={["h-10 px-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-slate-300", className].join(" ")} {...props} />;
}

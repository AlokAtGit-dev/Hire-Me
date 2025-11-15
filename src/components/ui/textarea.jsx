
import React from 'react'
export function Textarea({ className = "", ...props }) {
  return <textarea className={["px-3 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-slate-300", className].join(" ")} {...props} />;
}

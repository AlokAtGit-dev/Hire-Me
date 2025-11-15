
import React from 'react'
export function Card({ className = "", ...props }) {
  return <div className={["bg-white border border-slate-200 shadow-sm", className].join(" ")} {...props} />;
}
export function CardHeader({ className = "", ...props }) {
  return <div className={["px-6 pt-6", className].join(" ")} {...props} />;
}
export function CardTitle({ className = "", ...props }) {
  return <h3 className={["font-semibold", className].join(" ")} {...props} />;
}
export function CardContent({ className = "", ...props }) {
  return <div className={["px-6 pb-6", className].join(" ")} {...props} />;
}

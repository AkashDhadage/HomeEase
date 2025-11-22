import React from "react";

export  function Switch({ checked, onChange, className = "" }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-[1.15rem] w-8 shrink-0 cursor-pointer rounded-full border border-transparent transition-colors outline-none
        ${checked ? "bg-purple-600" : "bg-gray-300"}
        ${className}`}
    >
      <span
        className={`pointer-events-none block size-4 rounded-full bg-white shadow transform transition-transform
          ${checked ? "translate-x-[calc(100%-2px)]" : "translate-x-0"}`}
      />
    </button>
  );
}

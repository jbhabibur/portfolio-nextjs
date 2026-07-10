// app/contact/components/InputField.tsx

"use client";

import React from "react";

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const InputField: React.FC<InputFieldProps> = ({ label, ...props }) => {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-semibold block text-txt-muted">
        {label}
        {props.required && <span className="text-act-pink ml-0.5">*</span>}
      </label>
      <input
        {...props}
        className="w-full bg-bg-sidebar bg-opacity-40 border border-border-line focus:border-act-blue text-white rounded-lg px-4 py-2.5 text-sm focus:outline-none transition-all placeholder:text-txt-muted/40"
      />
    </div>
  );
};

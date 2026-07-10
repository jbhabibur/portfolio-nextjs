// app/contact/components/TextAreaField.tsx

"use client";

import React from "react";

interface TextAreaFieldProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export const TextAreaField: React.FC<TextAreaFieldProps> = ({
  label,
  ...props
}) => {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-semibold block text-txt-muted">
        {label}
        {props.required && <span className="text-act-pink ml-0.5">*</span>}
      </label>
      <textarea
        {...props}
        className="w-full bg-bg-sidebar bg-opacity-40 border border-border-line focus:border-act-blue text-white rounded-lg px-4 py-2.5 text-sm focus:outline-none transition-all resize-none placeholder:text-txt-muted/40"
      />
    </div>
  );
};

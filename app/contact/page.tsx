// app/contact/page.tsx

"use client";

import React, { useState } from "react";
import Link from "next/link";
import toast, { Toaster } from "react-hot-toast";
import { InputField } from "./components/InputField";
import { TextAreaField } from "./components/TextAreaField";
import { CodePreview } from "./components/CodePreview";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // Dynamic payload binding
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);

    // Trigger success toast at top-center on form submission
    toast.success("Message sent successfully! 🚀");

    // Optional: Reset form fields after successful submission
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="w-full text-txt-primary flex flex-col font-mono relative overflow-hidden bg-transparent select-none">
      {/* Global toast notification configuration with theme-adjusted styles */}
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          style: {
            background: "var(--bg-sidebar, #1e1e2e)", // Fallback color if CSS variable isn't resolved directly
            color: "var(--txt-primary, #cdd6f4)",
            border: "1px solid var(--border-line, rgba(255,255,255,0.1))",
            fontFamily: "monospace",
            fontSize: "12px",
            borderRadius: "8px",
            backdropFilter: "blur(8px)",
          },
          success: {
            iconTheme: {
              primary: "var(--act-blue, #35b5ff)",
              secondary: "var(--bg-main, #11111b)",
            },
          },
        }}
      />

      <div className="relative z-10 flex flex-col flex-1 overflow-hidden">
        {/* Editor Styled Tab Header */}
        <div className="w-full flex items-center justify-between border-b border-border-line bg-bg-sidebar bg-opacity-40 backdrop-blur-md text-xs shrink-0 select-none">
          <div className="flex items-center">
            <div className="border-r border-border-line bg-bg-main bg-opacity-80 text-white px-5 py-2.5 flex items-center gap-4 border-b-2 border-b-act-orange">
              <span>contact.js</span>
              <Link
                href="/"
                className="opacity-40 hover:opacity-100 transition-colors cursor-pointer"
              >
                ✕
              </Link>
            </div>
          </div>
        </div>

        {/* Master Container Workspace */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 overflow-y-auto lg:overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-border-line">
          {/* Form Interactive Engine Section */}
          <div className="p-6 md:p-12 flex flex-col justify-center overflow-y-auto custom-scrollbar">
            <form
              onSubmit={handleSubmit}
              className="max-w-xl w-full mx-auto space-y-5"
            >
              <InputField
                label="Name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
              />

              <InputField
                label="Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="johndoe@gmail.com"
                required
              />

              <InputField
                label="Subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project Request"
                required
              />

              <TextAreaField
                label="Message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Hey, let's connect!"
                required
              />

              {/* Form Submission Controller */}
              <button
                type="submit"
                className="bg-act-blue hover:brightness-110 text-white px-5 py-2.5 rounded-lg text-xs font-medium flex items-center gap-2 transition-all active:scale-[0.98] shadow-lg shadow-act-blue/10 cursor-pointer"
              >
                <span>Send Message</span>
                <span>🚀</span>
              </button>
            </form>
          </div>

          {/* IDE Live Preview Section */}
          <div className="p-6 md:p-12 bg-bg-main bg-opacity-20 flex items-center justify-center overflow-y-auto custom-scrollbar">
            <CodePreview formData={formData} />
          </div>
        </div>
      </div>
    </div>
  );
}

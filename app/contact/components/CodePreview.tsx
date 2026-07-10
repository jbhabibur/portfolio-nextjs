// app/contact/components/CodePreview.tsx

"use client";

import React from "react";

interface CodePreviewProps {
  formData: {
    name: string;
    email: string;
    subject: string;
    message: string;
  };
}

export const CodePreview: React.FC<CodePreviewProps> = ({ formData }) => {
  const totalLines = 14;

  return (
    <div className="w-full max-w-xl font-mono text-sm leading-6 select-text">
      <div className="flex gap-6">
        {/* Render editor line numbers */}
        <div className="text-txt-muted opacity-40 text-right select-none pr-2 space-y-0.5">
          {[...Array(totalLines)].map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>

        {/* Real-time sync JS object output parser */}
        <div className="flex-1 space-y-4">
          <div>
            <span className="text-act-green">const </span>
            <span className="text-act-blue">button </span>
            <span className="text-white">= </span>
            <span className="text-white">document.</span>
            <span className="text-act-orange">getElementById</span>
            <span className="text-txt-primary">(</span>
            <span className="text-act-green">&quot;sendBtn&quot;</span>
            <span className="text-txt-primary">);</span>
          </div>

          <div>
            <span className="text-act-green">const </span>
            <span className="text-act-blue">message </span>
            <span className="text-white">= </span>
            <span className="text-txt-primary">&#123;</span>

            <div className="pl-6 mt-1">
              <span className="text-act-pink">Name</span>
              <span className="text-white">: </span>
              <span className="text-act-green">
                &quot;{formData.name}&quot;
              </span>
              <span className="text-white">,</span>
            </div>

            <div className="pl-6">
              <span className="text-act-pink">Email</span>
              <span className="text-white">: </span>
              <span className="text-act-green">
                &quot;{formData.email}&quot;
              </span>
              <span className="text-white">,</span>
            </div>

            <div className="pl-6">
              <span className="text-act-pink">Subject</span>
              <span className="text-white">: </span>
              <span className="text-act-green">
                &quot;{formData.subject}&quot;
              </span>
              <span className="text-white">,</span>
            </div>

            <div className="pl-6 mb-1">
              <span className="text-act-pink">Message</span>
              <span className="text-white">: </span>
              <span className="text-act-green">
                &quot;{formData.message}&quot;
              </span>
            </div>

            <span className="text-txt-primary">&#125;</span>
          </div>

          <div>
            <span className="text-white">button.</span>
            <span className="text-act-orange">addEventListener</span>
            <span className="text-txt-primary">(</span>
            <span className="text-act-green">&quot;click&quot;</span>
            <span className="text-white">, </span>
            <span className="text-txt-primary font-sans">() =&gt;</span>
            <span className="text-white"> </span>
            <span className="text-txt-primary">&#123;</span>

            <div className="pl-6">
              <span className="text-white">form.</span>
              <span className="text-act-orange">send</span>
              <span className="text-txt-primary">(</span>
              <span className="text-act-blue">message</span>
              <span className="text-txt-primary">);</span>
            </div>

            <span className="text-txt-primary">&#125;)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

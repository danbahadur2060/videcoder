"use client";

import React from "react";

export default function LoadingPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center bg-white overflow-hidden text-center px-6">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 -z-10">
        <div className="h-full w-full bg-[repeating-linear-gradient(to_right,rgba(99,102,241,0.08)_1px,transparent_1px),repeating-linear-gradient(to_bottom,rgba(99,102,241,0.08)_1px,transparent_1px)] bg-[length:40px_40px] animate-[gridMove_12s_linear_infinite]"></div>
      </div>

      {/* Spinner and Text */}
      <div className="flex flex-col items-center space-y-6">
        <div className="w-16 h-16 border-4 border-t-indigo-600 border-gray-200 rounded-full animate-spin"></div>
        <p className="text-lg text-gray-600">
          Loading your AI-powered designs...
        </p>
      </div>

      {/* Inline Tailwind Keyframes */}
      <style>
        {`
          @keyframes gridMove {
            0% { background-position: 0 0, 0 0; }
            100% { background-position: 40px 40px, 40px 40px; }
          }
        `}
      </style>
    </main>
  );
}

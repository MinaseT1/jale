"use client";

import { cn } from "@/lib/utils";
import React from "react";

interface BorderBeamTextProps {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  borderWidth?: number;
  colorFrom?: string;
  colorTo?: string;
  delay?: number;
}

export const BorderBeamText = ({
  children,
  className,
  duration = 15,
  borderWidth = 2,
  colorFrom = "#3b82f6",
  colorTo = "#8b5cf6",
  delay = 0,
}: BorderBeamTextProps) => {
  return (
    <div
      className={cn(
        "relative inline-block overflow-hidden rounded-lg bg-gradient-to-r from-[#2e368f]/10 to-[#2e3192]/10 p-1",
        className
      )}
      style={{
        "--duration": duration,
        "--border-width": borderWidth,
        "--color-from": colorFrom,
        "--color-to": colorTo,
        "--delay": delay,
      } as React.CSSProperties}
    >
      {/* Animated border */}
      <div
        className="absolute inset-0 rounded-lg opacity-75"
        style={{
          background: `conic-gradient(from 0deg, ${colorFrom}, ${colorTo}, ${colorFrom})`,
          animation: `border-beam ${duration}s linear infinite`,
          animationDelay: `${delay}s`,
        }}
      />
      
      {/* Inner content with background */}
      <div className="relative z-10 rounded-lg bg-white px-6 py-3">
        {children}
      </div>
      
      {/* CSS Animation */}
      <style jsx>{`
        @keyframes border-beam {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default BorderBeamText;
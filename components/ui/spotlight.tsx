"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface SpotlightProps {
  className?: string;
  fill?: string;
}

export const Spotlight = ({ className, fill }: SpotlightProps) => {
  return (
    <>
      {/* Top left spotlight */}
      <div
        className={cn(
          "pointer-events-none fixed top-0 left-0 z-30",
          className
        )}
        style={{
          width: "800px",
          height: "800px",
          background: `radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)`
        }}
      />
      
      {/* Bottom right spotlight */}
      <div
        className={cn(
          "pointer-events-none fixed bottom-0 right-0 z-30",
          className
        )}
        style={{
          width: "600px",
          height: "600px",
          background: `radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%)`
        }}
      />
      
      {/* Center spotlight */}
      <div
        className={cn(
          "pointer-events-none fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30",
          className
        )}
        style={{
          width: "1000px",
          height: "1000px",
          background: `radial-gradient(circle, rgba(59, 130, 246, 0.05) 0%, transparent 80%)`
        }}
      />
    </>
  );
};

export default Spotlight;
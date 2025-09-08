"use client";

import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlowingCardProps {
  title: string;
  description: string;
  icon?: string;
  className?: string;
  children?: ReactNode;
}

export const GlowingCard = ({
  title,
  description,
  icon,
  className,
  children,
}: GlowingCardProps) => {
  return (
    <div className={cn("relative group", className)}>
      <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
      <div className="relative px-8 py-10 bg-white rounded-lg leading-none flex flex-col space-y-6 h-full">
        <div className="flex items-center space-x-4">
          {icon && (
            <span className="text-3xl">{icon}</span>
          )}
          <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
        </div>
        <p className="text-gray-600 leading-relaxed flex-grow">{description}</p>
        {children}
      </div>
    </div>
  );
};

export default GlowingCard;

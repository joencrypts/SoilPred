import React from "react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-center">
          <img 
            src="/logo.png" 
            alt="Logo" 
            className="h-10 w-auto"
          />
        </div>
      </div>
    </header>
  );
}
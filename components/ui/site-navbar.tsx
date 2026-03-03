"use client";

import { Button } from "@/components/ui/button";

export function SiteNavbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <a href="/" className="font-semibold tracking-tight">
          Mayur
          <span className="text-muted-foreground">.dev</span>
        </a>

        <nav className="hidden sm:flex items-center gap-2">
          <Button variant="ghost" asChild>
            <a href="/#tech">Tech</a>
          </Button>
          <Button variant="ghost" asChild>
            <a href="/#projects">Projects</a>
          </Button>
          <Button variant="ghost" asChild>
            <a href="/#experience">Experience</a>
          </Button>
          <Button variant="ghost" asChild>
            <a href="/#contact">Contact</a>
          </Button>
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="outline" asChild className="hidden sm:inline-flex">
            <a href="https://github.com/Mayurarora123" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </Button>
          <Button asChild className="hidden sm:inline-flex">
            <a href="/#contact">Hire me</a>
          </Button>

          <Button variant="outline" asChild className="hidden sm:inline-flex">
            <a href="/resume.pdf" target="_blank" rel="noreferrer">
                Resume
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
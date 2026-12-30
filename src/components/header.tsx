"use client";

import { BookOpen, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ThemeToggle } from "@/components/theme-toggle";
import { GITHUB_REPO_URL } from "@/lib/site";

interface HeaderProps {
  onOpenPrivacy: () => void;
}

function JsoniqLogoMark() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className="block size-8 shrink-0"
      aria-hidden="true"
    >
      <rect width="24" height="24" rx="5.5" className="fill-primary" />
      <path
        d="M9.5 7C8 7 7.6 7.8 7.6 9v1.7c0 .8-.3 1.1-1 1.3.7.2 1 .5 1 1.3V15c0 1.2.4 2 1.9 2"
        fill="none"
        className="stroke-primary-foreground"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 7c1.5 0 1.9.8 1.9 2v1.7c0 .8.3 1.1 1 1.3-.7.2-1 .5-1 1.3V15c0 1.2-.4 2-1.9 2"
        fill="none"
        className="stroke-primary-foreground"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="1.2" className="fill-primary-foreground/70" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="size-4"
      aria-hidden="true"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export function Header({ onOpenPrivacy }: HeaderProps) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-chrome px-4 sm:px-5">
      <div className="flex min-w-0 items-center gap-3">
        <a
          href="#top"
          className="inline-flex h-8 items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="JSONiq home"
        >
          <JsoniqLogoMark />
          <h1 className="flex h-8 items-center gap-2.5 text-lg font-semibold leading-none tracking-tight text-foreground">
            <span className="inline-flex items-center leading-none">JSONiq</span>
            <span
              className="hidden h-4 w-px shrink-0 bg-muted-foreground/35 sm:block"
              aria-hidden="true"
            />
            <span className="hidden items-center text-xs font-normal leading-none text-muted-foreground sm:inline-flex">
              Formatter, Validator &amp; Minifier
            </span>
          </h1>
        </a>
      </div>

      <nav aria-label="Primary navigation" className="flex items-center gap-1">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              id="guide-link-button"
              variant="ghost"
              size="icon-sm"
              asChild
              className="text-muted-foreground hover:text-foreground"
            >
              <a href="#about" aria-label="Jump to guide">
                <BookOpen className="size-4" />
              </a>
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">Guide</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              id="privacy-info-button"
              variant="ghost"
              size="icon-sm"
              onClick={onOpenPrivacy}
              className="text-status-valid hover:text-status-valid"
              aria-label="Privacy details: processed locally in your browser"
            >
              <ShieldCheck className="size-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            100% local · Processed in your browser
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              id="github-link-button"
              variant="ghost"
              size="icon-sm"
              asChild
              className="text-muted-foreground hover:text-foreground"
            >
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View JSONiq on GitHub"
              >
                <GitHubIcon />
              </a>
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">GitHub</TooltipContent>
        </Tooltip>

        <ThemeToggle />
      </nav>
    </header>
  );
}

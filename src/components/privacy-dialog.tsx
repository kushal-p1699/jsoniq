"use client";

import { ShieldCheck } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface PrivacyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PrivacyDialog({ open, onOpenChange }: PrivacyDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base">
            <ShieldCheck className="size-4 text-status-valid" />
            100% Local Processing
          </DialogTitle>
          <DialogDescription>
            Your JSON never leaves this browser tab.
          </DialogDescription>
        </DialogHeader>
        <ul className="space-y-2.5 text-sm text-muted-foreground leading-relaxed">
          <li>
            <strong className="font-medium text-foreground">Zero uploads:</strong>{" "}
            Formatting, validation, and minification run exclusively in memory using
            your browser&apos;s native JSON engine.
          </li>
          <li>
            <strong className="font-medium text-foreground">Zero persistence:</strong>{" "}
            Document content is never written to cookies, localStorage, sessionStorage,
            or any remote server.
          </li>
          <li>
            <strong className="font-medium text-foreground">Minimal preference storage:</strong>{" "}
            Only your light/dark theme choice is saved locally.
          </li>
          <li>
            <strong className="font-medium text-foreground">No content logging:</strong>{" "}
            Editor input is never logged to analytics or browser console output.
          </li>
        </ul>
      </DialogContent>
    </Dialog>
  );
}

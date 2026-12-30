"use client";

import { Keyboard } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SHORTCUTS } from "@/lib/shortcuts";

interface ShortcutsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isMac: boolean;
}

export function ShortcutsDialog({
  open,
  onOpenChange,
  isMac,
}: ShortcutsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader className="pr-6">
          <DialogTitle className="flex items-center gap-2 text-base">
            <Keyboard className="size-4 text-muted-foreground" />
            Keyboard Shortcuts
          </DialogTitle>
          <DialogDescription>
            Work quickly without leaving the keyboard.
          </DialogDescription>
        </DialogHeader>
        <div className="min-w-0 divide-y divide-border">
          {SHORTCUTS.map((shortcut) => {
            const keys = isMac ? shortcut.mac : shortcut.other;
            return (
              <div
                key={shortcut.id}
                className="flex items-center justify-between gap-4 py-2.5 text-sm"
              >
                <div className="min-w-0 flex-1">
                  <div className="font-medium text-foreground">
                    {shortcut.label}
                  </div>
                  <div className="text-xs leading-relaxed text-muted-foreground">
                    {shortcut.description}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  {keys.map((key) => (
                    <kbd
                      key={key}
                      className="inline-flex min-w-6 items-center justify-center rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] font-medium text-foreground"
                    >
                      {key}
                    </kbd>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}

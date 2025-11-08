"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  ImageIcon,
  FileUp,
  MonitorIcon,
  CircleUserRound,
  ArrowUpIcon,
  Paperclip,
  Code2,
  Palette,
  Layers,
  Rocket,
} from "lucide-react";

interface AutoResizeProps {
  minHeight: number;
  maxHeight?: number;
}

function useAutoResizeTextarea({ minHeight, maxHeight }: AutoResizeProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const adjustHeight = useCallback(
    (reset?: boolean) => {
      const textarea = textareaRef.current;
      if (!textarea) return;

      if (reset) {
        textarea.style.height = `${minHeight}px`;
        return;
      }

      textarea.style.height = `${minHeight}px`;
      const newHeight = Math.max(
        minHeight,
        Math.min(textarea.scrollHeight, maxHeight ?? Infinity)
      );
      textarea.style.height = `${newHeight}px`;
    },
    [minHeight, maxHeight]
  );

  useEffect(() => {
    if (textareaRef.current) textareaRef.current.style.height = `${minHeight}px`;
  }, [minHeight]);

  return { textareaRef, adjustHeight };
}

export default function RuixenMoonChat() {
  const [message, setMessage] = useState("");
  const { textareaRef, adjustHeight } = useAutoResizeTextarea({
    minHeight: 48,
    maxHeight: 150,
  });

  return (
    <div className="w-full max-w-3xl">
      <div className="relative bg-background/60 backdrop-blur-md rounded-xl border border-border">
        <Textarea
          ref={textareaRef}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            adjustHeight();
          }}
          placeholder="Type your request..."
          className={cn(
            "w-full px-4 py-3 resize-none border-none",
            "bg-transparent text-foreground text-sm",
            "focus-visible:ring-0 focus-visible:ring-offset-0",
            "placeholder:text-muted-foreground min-h-[48px]"
          )}
          style={{ overflow: "hidden" }}
        />

        <div className="flex items-center justify-between p-3">
          <Button
            variant="ghost"
            size="icon"
            className="text-foreground hover:bg-muted"
          >
            <Paperclip className="w-4 h-4" />
          </Button>

          <div className="flex items-center gap-2">
            <Button
              disabled
              className={cn(
                "flex items-center gap-1 px-3 py-2 rounded-lg transition-colors",
                "bg-muted text-muted-foreground cursor-not-allowed"
              )}
            >
              <ArrowUpIcon className="w-4 h-4" />
              <span className="sr-only">Send</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center flex-wrap gap-3 mt-6">
        <QuickAction icon={<Code2 className="w-4 h-4" />} label="Generate Code" />
        <QuickAction icon={<Rocket className="w-4 h-4" />} label="Launch App" />
        <QuickAction icon={<Layers className="w-4 h-4" />} label="UI Components" />
        <QuickAction icon={<Palette className="w-4 h-4" />} label="Theme Ideas" />
        <QuickAction icon={<CircleUserRound className="w-4 h-4" />} label="User Dashboard" />
        <QuickAction icon={<MonitorIcon className="w-4 h-4" />} label="Landing Page" />
        <QuickAction icon={<FileUp className="w-4 h-4" />} label="Upload Docs" />
        <QuickAction icon={<ImageIcon className="w-4 h-4" />} label="Image Assets" />
      </div>
    </div>
  );
}

interface QuickActionProps {
  icon: React.ReactNode;
  label: string;
}

function QuickAction({ icon, label }: QuickActionProps) {
  return (
    <Button
      variant="outline"
      className="flex items-center gap-2 rounded-full border-border bg-background/50 text-foreground hover:text-primary hover:bg-muted"
    >
      {icon}
      <span className="text-xs">{label}</span>
    </Button>
  );
}

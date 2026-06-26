"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";

export function NewsletterForm({
  placeholder,
  success,
}: {
  placeholder: string;
  success: string;
}) {
  const [email, setEmail] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!/.+@.+\..+/.test(email)) return;
    toast.success(success);
    setEmail("");
  }

  return (
    <form onSubmit={onSubmit} className="relative max-w-sm">
      <Input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="h-11 rounded-full border-border bg-muted pr-12 text-foreground placeholder:text-muted-foreground focus-visible:border-gold/60 focus-visible:ring-gold/30"
      />
      <button
        type="submit"
        aria-label={placeholder}
        className="absolute right-1 top-1 grid size-9 place-items-center rounded-full bg-gold text-navy transition-colors hover:bg-gold-light"
      >
        <ArrowRight className="size-4" />
      </button>
    </form>
  );
}

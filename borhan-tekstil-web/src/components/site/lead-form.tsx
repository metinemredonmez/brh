"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface Field {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  options?: { value: string; label: string }[];
  required?: boolean;
  half?: boolean;
}

export function LeadForm({
  fields,
  submit,
  sendingLabel,
  success,
  error,
}: {
  fields: Field[];
  submit: string;
  sendingLabel: string;
  success: string;
  error: string;
}) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);

  const set = (name: string, v: string) => setValues((s) => ({ ...s, [name]: v }));

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const missing = fields.some((f) => f.required && !values[f.name]?.trim());
    if (missing) {
      toast.error(error);
      return;
    }
    setSending(true);
    // NOT: Back-end henüz yok — gönderim simüle ediliyor (ileride API route'a bağlanacak).
    window.setTimeout(() => {
      setSending(false);
      toast.success(success);
      setValues({});
    }, 700);
  }

  const fieldClass =
    "h-11 rounded-xl border-border bg-muted text-foreground placeholder:text-muted-foreground focus-visible:border-gold/60 focus-visible:ring-gold/25";

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {fields.map((f) => (
        <div
          key={f.name}
          className={cn("flex flex-col gap-1.5", f.half ? "sm:col-span-1" : "sm:col-span-2")}
        >
          <Label htmlFor={f.name} className="text-sm font-medium text-foreground/80">
            {f.label}
            {f.required && <span className="text-gold-dark"> *</span>}
          </Label>

          {f.type === "textarea" ? (
            <Textarea
              id={f.name}
              value={values[f.name] || ""}
              onChange={(e) => set(f.name, e.target.value)}
              rows={4}
              className="rounded-xl border-border bg-muted text-foreground placeholder:text-muted-foreground focus-visible:border-gold/60 focus-visible:ring-gold/25"
            />
          ) : f.type === "select" ? (
            <select
              id={f.name}
              value={values[f.name] || ""}
              onChange={(e) => set(f.name, e.target.value)}
              className={cn(fieldClass, "px-3 text-sm outline-none [&>option]:text-navy")}
            >
              <option value="" disabled>
                —
              </option>
              {f.options?.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          ) : (
            <Input
              id={f.name}
              type={f.type || "text"}
              value={values[f.name] || ""}
              onChange={(e) => set(f.name, e.target.value)}
              className={fieldClass}
            />
          )}
        </div>
      ))}

      <div className="sm:col-span-2">
        <Button
          type="submit"
          disabled={sending}
          size="lg"
          className="rounded-full bg-gold px-8 font-semibold text-navy-deep hover:bg-gold-light glow-gold"
        >
          {sending ? sendingLabel : submit}
        </Button>
      </div>
    </form>
  );
}

"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { BellRing, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Checkbox, Field, Input } from "@/components/ui/form";
import { track } from "@/lib/analytics";

/** Shown in place of the buy buttons while CHECKOUT_LIVE is off → HQ → Website Leads, type "Kit waitlist". */
export function WaitlistForm({ kitName }: { kitName: string }) {
  const page = usePathname();
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const val = (k: string) => String(fd.get(k) ?? "");
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/public/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "waitlist", name: val("name"), phone: val("phone"), email: val("email"), website: val("website"), message: `Waitlist: ${kitName}`, page }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Could not send. Please try again.");
      track("generate_lead", { lead_type: "waitlist", form: "waitlist" });
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send. Please try again.");
      setState("idle");
    }
  }

  return (
    <div id="waitlist" className="scroll-mt-28 rounded-[var(--radius-md)] border border-graphite/15 bg-paper-50 p-4 shadow-[var(--shadow-paper)] sm:p-5">
      {state === "done" ? (
        <p role="status" className="flex items-start gap-3 text-sm leading-relaxed text-charcoal">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-graphite" aria-hidden />
          <span>
            <strong className="font-semibold text-graphite">You&rsquo;re on the list.</strong> We&rsquo;ll contact you when the {kitName} goes on sale. You haven&rsquo;t been charged and you don&rsquo;t have to buy.
          </span>
        </p>
      ) : (
        <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <p className="flex items-center gap-2 font-semibold text-graphite">
              <BellRing className="size-4" aria-hidden /> Not on sale yet
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-charcoal">Leave your details and we&rsquo;ll tell you when you can order this kit. No payment now.</p>
          </div>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <Field label="Your name" htmlFor="wl-name" required className="sm:col-span-2">
            <Input id="wl-name" name="name" required maxLength={120} autoComplete="name" />
          </Field>
          <Field label="Phone / WhatsApp" htmlFor="wl-phone" required>
            <Input id="wl-phone" name="phone" type="tel" required autoComplete="tel" placeholder="+91" />
          </Field>
          <Field label="Email" htmlFor="wl-email">
            <Input id="wl-email" name="email" type="email" autoComplete="email" />
          </Field>
          <div className="sm:col-span-2">
            <Checkbox name="adult" required label="I am 18 or older (a parent or teacher)" />
          </div>
          {error && (
            <p role="alert" className="text-sm text-bad sm:col-span-2">
              {error}
            </p>
          )}
          <Button type="submit" size="lg" disabled={state === "sending"} className="w-full sm:col-span-2">
            {state === "sending" ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <BellRing className="size-4" aria-hidden />}
            {state === "sending" ? "Sending…" : "Join the waitlist"}
          </Button>
        </form>
      )}
    </div>
  );
}

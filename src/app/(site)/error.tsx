"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

/** Shown inside the site's menu and footer when a page fails. */
export default function SiteError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <div className="container-bp flex min-h-[70svh] flex-col items-start justify-center py-28">
      <h1 className="text-4xl font-bold tracking-[-0.03em] sm:text-5xl">This page did not load</h1>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-charcoal">Something went wrong on our side. Try again, or go back to the kits.</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Button onClick={() => retry()} size="lg">
          Try again
        </Button>
        <Button href="/" variant="secondary" size="lg">
          See the kits
        </Button>
      </div>
    </div>
  );
}

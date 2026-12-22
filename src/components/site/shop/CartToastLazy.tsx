"use client";

import dynamic from "next/dynamic";

/** The cart message is only fetched when ordering is open, so waitlist pages stay light. */
export const CartToastLazy = dynamic(() => import("./CartToast").then((m) => m.CartToast), { ssr: false });

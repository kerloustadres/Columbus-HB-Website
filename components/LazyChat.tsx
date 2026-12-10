"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// The chat is a separate bundle that only downloads once the page is idle, so it never competes
// with the first paint or the first tap.
const ChatWidget = dynamic(() => import("./ChatWidget"), { ssr: false });

export default function LazyChat() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(() => setReady(true), { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(() => setReady(true), 2000);
    return () => clearTimeout(t);
  }, []);
  return ready ? <ChatWidget /> : null;
}

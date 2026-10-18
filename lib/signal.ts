"use client";

import { useSyncExternalStore } from "react";

// The `bw` command flips html[data-signal="off"]; 3D materials need the resolved colour.
const ON = "#FF4A22";
const OFF = "#D9DBE1";

export function isSignalOff() {
  return document.documentElement.dataset.signal === "off";
}

export function setSignalOff(off: boolean) {
  const root = document.documentElement;
  if (off) root.dataset.signal = "off";
  else delete root.dataset.signal;
  try {
    localStorage.setItem("signal", off ? "off" : "on");
  } catch {}
}

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-signal"] });
  return () => mo.disconnect();
}

/** Current signal colour as a hex string, updating live when `bw` toggles. */
export function useSignalColor() {
  return useSyncExternalStore(
    subscribe,
    () => (isSignalOff() ? OFF : ON),
    () => ON,
  );
}

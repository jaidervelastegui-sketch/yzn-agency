"use client";

import { useSyncExternalStore, useState } from "react";
import Loader from "@/components/ui/Loader";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function PageShell({ children }) {
  // Client-only loader: SSR and no-JS render the content without an overlay.
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const [showLoader, setShowLoader] = useState(true);

  return (
    <>
      {children}
      {mounted && showLoader && <Loader onFinish={() => setShowLoader(false)} />}
    </>
  );
}

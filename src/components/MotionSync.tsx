"use client";

import { useEffect } from "react";
import { useSettings } from "@/lib/client/store";

export function MotionSync() {
  const [settings] = useSettings();
  useEffect(() => {
    document.documentElement.dataset.motion = settings.motion;
  }, [settings.motion]);
  return null;
}

"use client";

import { UIProvider } from "@/context/UIContext";
import SlideCart from "@/components/layout/SlideCart";
import ExitIntentPopup from "@/components/layout/ExitIntentPopup";

export default function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <UIProvider>
      {children}
      <SlideCart />
      <ExitIntentPopup />
    </UIProvider>
  );
}

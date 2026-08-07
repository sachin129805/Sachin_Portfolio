"use client";

import { ReactNode } from "react";
import { TravelProvider as Provider } from "./TravelContext";
import TravelOverlay from "./TravelOverlay";

export default function TravelProvider({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Provider>
      {children}
      <TravelOverlay />
    </Provider>
  );
}
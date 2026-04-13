"use client";

import { Skill } from "@/data/constants";
import React, { createContext, useContext, useMemo, useState } from "react";

type TechSpotlightContextValue = {
  activeSkill: Skill | null;
  setActiveSkill: (skill: Skill | null) => void;
};

const TechSpotlightContext = createContext<TechSpotlightContextValue | null>(
  null
);

export function TechSpotlightProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [activeSkill, setActiveSkill] = useState<Skill | null>(null);

  const value = useMemo(
    () => ({
      activeSkill,
      setActiveSkill,
    }),
    [activeSkill]
  );

  return (
    <TechSpotlightContext.Provider value={value}>
      {children}
    </TechSpotlightContext.Provider>
  );
}

export function useTechSpotlight() {
  const context = useContext(TechSpotlightContext);

  if (!context) {
    throw new Error("useTechSpotlight must be used within TechSpotlightProvider");
  }

  return context;
}

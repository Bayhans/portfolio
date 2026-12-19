"use client";

import { createContext, useContext, type ReactNode } from "react";
import { en, type Content } from "@/data/content";
import { contentFor, type Lang } from "@/lang";

const ContentContext = createContext<Content>(en);

/** Gives every component the text for one language */
export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <ContentContext.Provider value={contentFor[lang]}>{children}</ContentContext.Provider>;
}

export const useContent = () => useContext(ContentContext);

"use client";

import { createContext, useContext, type ReactNode } from "react";
import { en, type Content } from "@/data/content";
import { contentFor, type Lang, type Page } from "@/lang";

const ContentContext = createContext<{ content: Content; page: Page }>({ content: en, page: "home" });

/** Gives every component the text for one language, and tells it which page it is on */
export function LangProvider({ lang, page = "home", children }: { lang: Lang; page?: Page; children: ReactNode }) {
  return <ContentContext.Provider value={{ content: contentFor[lang], page }}>{children}</ContentContext.Provider>;
}

export const useContent = () => useContext(ContentContext).content;
export const usePage = () => useContext(ContentContext).page;

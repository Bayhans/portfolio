import { en, type Content } from "@/data/content";
import { no } from "@/data/content.no";

export type Lang = "en" | "no";

export const contentFor: Record<Lang, Content> = { en, no };

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Address of the home page in a language */
export const homeHref = (lang: Lang) => `${basePath}/${lang === "no" ? "no/" : ""}`;

/**
 * Runs in <head> before the page is shown:
 * - on the English page, visitors whose browser language is Norwegian (or who chose Norwegian before)
 *   are sent to the Norwegian page; a saved choice of English keeps them on the English one
 * - on the Norwegian page it sets <html lang="nb"> for screen readers and search engines
 */
export const langScript = `(function(){try{
var b=${JSON.stringify(basePath)},p=location.pathname,isNo=p.indexOf(b+'/no/')===0||p===b+'/no';
if(isNo){document.documentElement.lang='nb';return;}
var s=null;try{s=localStorage.getItem('lang');}catch(e){}
var l=((navigator.languages&&navigator.languages[0])||navigator.language||'').toLowerCase();
if(s==='no'||(!s&&/^(nb|nn|no)(-|$)/.test(l))){location.replace(b+'/no/'+location.hash);}
}catch(e){}})();`;

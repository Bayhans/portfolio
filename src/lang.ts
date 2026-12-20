import { en, type Content } from "@/data/content";
import { ar } from "@/data/content.ar";
import { no } from "@/data/content.no";

export type Lang = "en" | "no" | "ar";
export type Page = "home" | "restaurants" | "logistics";

export const langs: Lang[] = ["en", "no", "ar"];
export const contentFor: Record<Lang, Content> = { en, no, ar };

/** The language code search engines and the <html> tag use */
export const htmlLang: Record<Lang, string> = { en: "en", no: "nb", ar: "ar" };
export const ogLocale: Record<Lang, string> = { en: "en_US", no: "nb_NO", ar: "ar_AR" };

/** Where each page lives in each language, relative to the site root */
export const routes: Record<Page, Record<Lang, string>> = {
  home: { en: "", no: "no/", ar: "ar/" },
  restaurants: { en: "restaurant-websites/", no: "no/nettside-restaurant/", ar: "ar/restaurant-websites/" },
  logistics: { en: "logistics-system/", no: "no/logistikksystem/", ar: "ar/logistics-system/" },
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const siteRoot = "https://bayhans.github.io/portfolio/";

/** Link to a page in a language, within the site */
export const pageHref = (page: Page, lang: Lang) => `${basePath}/${routes[page][lang]}`;
/** Full public address of a page in a language */
export const pageUrl = (page: Page, lang: Lang) => siteRoot + routes[page][lang];
export const homeHref = (lang: Lang) => pageHref("home", lang);

/** hreflang alternates for a page, for metadata and the sitemap */
export const alternatesFor = (page: Page) => ({
  en: pageUrl(page, "en"),
  nb: pageUrl(page, "no"),
  ar: pageUrl(page, "ar"),
  "x-default": pageUrl(page, "en"),
});

/**
 * Runs in <head> before the page is shown:
 * - on an English page, visitors whose browser is set to Norwegian or Arabic (or who chose one of
 *   those before) are sent to the same page in that language; a saved choice of English keeps them here
 * - on a Norwegian or Arabic page it sets <html lang> (and right-to-left for Arabic)
 */
export const langScript = `(function(){try{
var b=${JSON.stringify(basePath)},r=${JSON.stringify(routes)},p=location.pathname.slice(b.length).replace(/^\\//,'');
if(p&&p.slice(-1)!=='/')p+='/';
var page=null,lang='en';
for(var k in r){for(var l in r[k]){if(r[k][l]===p){page=k;lang=l;}}}
var d=document.documentElement;
if(lang==='no'){d.lang='nb';return;}
if(lang==='ar'){d.lang='ar';d.dir='rtl';return;}
if(!page)return;
var s=null;try{s=localStorage.getItem('lang');}catch(e){}
var bl=((navigator.languages&&navigator.languages[0])||navigator.language||'').toLowerCase();
var t=s||(/^(nb|nn|no)(-|$)/.test(bl)?'no':/^ar(-|$)/.test(bl)?'ar':'en');
if(t!=='en'&&r[page][t]!==undefined){location.replace(b+'/'+r[page][t]+location.hash);}
}catch(e){}})();`;

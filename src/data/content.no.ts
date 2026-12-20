// Norsk (bokmål) versjon av all tekst på siden. Samme oppbygning som content.ts:
// slugs, ikoner, lenker og tech-nøkler må være like, bare teksten er oversatt.
import { en, type Content } from "./content";

const enProject = (slug: string) => en.projects.find((p) => p.slug === slug)!;

export const no: Content = {
  lang: "no",

  site: {
    ...en.site,
    title: "Frilans fullstack-utvikler",
    url: "https://bayhans.github.io/portfolio/no/",
    description:
      "Frilans fullstack-utvikler som lager webapper, API-er, WordPress-plattformer og nettsider for restauranter med React, Next.js, TypeScript, .NET og PHP.",
    shareDescription:
      "Webapper, API-er og WordPress-plattformer med React, TypeScript, .NET og PHP, bygget fra start til slutt og fulgt opp etter lansering.",
  },

  heroRoles: ["Fullstack-utvikler", "React og TypeScript", ".NET- og PHP-backend"],

  heroTagline: "Jeg bygger ryddige, pålitelige løsninger fra start til slutt.",

  about: {
    intro: [
      "Jeg er en fullstack-utvikler som lager komplette løsninger, fra databasen og API-et til grensesnittet folk bruker hver dag. Jeg jobber med React og TypeScript i frontend og .NET og PHP i backend, og jeg tar prosjekter fra de første kravene gjennom arkitektur, utvikling og lansering til langsiktig vedlikehold.",
      "Jeg bryr meg om programvare som er godt testet, tydelig dokumentert og lett for neste utvikler å sette seg inn i, og jeg liker å bygge for ekte fellesskap, fra logistikkselskaper til skoler og elever. Jeg er åpen for frilansoppdrag og for å bli med i et team der jeg kan ta ansvar for meningsfullt arbeid.",
    ],
  },

  skillGroups: [
    { label: "Språk", items: ["TypeScript", "JavaScript", "C#", "PHP", "SQL", "HTML", "CSS"] },
    { label: "Frontend", items: ["React", "Next.js", "Vite", "Tailwind CSS", "SASS", "HTMX", "Twig"] },
    {
      label: "Backend",
      items: [".NET 8 / ASP.NET Core", "REST-API-er", "CQRS og event sourcing", "JWT-autentisering", "Node.js", "WPF", "WordPress", "CorePublish"],
    },
    { label: "Data", items: ["PostgreSQL", "MySQL", "SQL Server", "Redis", "Firestore"] },
    { label: "Verktøy og DevOps", items: ["Git", "GitHub", "GitLab", "GitHub Actions", "Docker", "Postman", "Figma"] },
    { label: "Maskinvare", items: ["ESP32-S3", "ESP32-C6", "STM32", "ESP-IDF / FreeRTOS", "NFC", "OpenSCAD", "3D-printing"] },
  ],

  strengths: [
    {
      title: "Frontend",
      icon: "frontend",
      text: "Raske, universelt utformede grensesnitt i React, Next.js og TypeScript, stylet med Tailwind CSS.",
      proof: ["abjad", "restaurants"],
    },
    {
      title: "Backend",
      icon: "backend",
      text: "API-er og forretningslogikk i .NET og PHP, med CQRS, event sourcing, JWT-autentisering og Redis.",
      proof: ["logistics"],
    },
    {
      title: "Levering",
      icon: "shipping",
      text: "Fra de første kravene til produksjon: Git, CI med GitHub Actions, Docker, automatiske tester og tydelig dokumentasjon.",
      proof: ["logistics", "abjad"],
    },
  ],

  techCategories: {
    frontend: "Frontend",
    backend: "Backend",
    data: "Data",
    tools: "Maskinvare og verktøy",
  },

  tech: {
    ...en.tech,
    printing: { label: "3D-printing", category: "tools" },
  },

  projects: [
    {
      ...enProject("abjad"),
      name: "Digital læring",
      tag: "Læringsplattformer · Fullstack",
      status: "Under arbeid",
      summary: "Læringsplattformer for skoler, foreninger og organisasjoner.",
      description:
        "Nettsteder for å lære, øve og følge fremgang, bygget rundt hvordan en gruppe faktisk underviser: interaktive spill og oppgaver, utskrivbare arbeidsark, lyd- og leseverktøy, fremdriftsoversikt og et studio der lærerne legger inn eget innhold rett i nettleseren. Den første er en språk- og leseplattform for barn, som er under aktiv utvikling.",
    },
    {
      ...enProject("bayboard"),
      tag: "Eget prosjekt · Maskinvare",
      status: "Under arbeid",
      summary: "Et delt smart-tastatur, designet og 3D-printet fra bunnen av.",
      description:
        "58 hot-swap-taster med keramiske tastekapper og RGB-lys per tast, styrekule, rullehjul og en haptisk dreieknapp, to skjermer, NFC og innebygd powerbank. Hver halvdel har sin egen kontroller (ESP32-S3 og ESP32-C6), og en STM32 styrer forsøkene med dreieknappen. Alt kan stilles inn på selve tastaturet, uten datamaskin.",
      stack: ["ESP32-S3", "ESP32-C6", "STM32", "ESP-IDF · C/C++ · FreeRTOS", "NFC", "OpenSCAD", "3D-printing"],
    },
    {
      ...enProject("logistics"),
      name: "Logistikk",
      tag: "Pakkelevering · Fullstack",
      summary: "Et komplett leverings- og logistikksystem for et pakkeleveringsfirma.",
      description:
        "Et REST-API i .NET 8 for bestillinger, ruter, sjåfører, forhandlere og sporing av pakker i sanntid, bygget med CQRS og event sourcing, JWT-autentisering og Redis, med et administrasjonsprogram i WPF og en offentlig nettside. Ved siden av en nettbasert leveringsplattform i PHP: admin- og lagersider for de ansatte, en sjåførvisning for mobil og en privat sporingslenke til hver kunde. Den kjører som WordPress-utvidelse eller frittstående på hvilken som helst PHP-server, med databasemigreringer som kjører trygt av seg selv.",
      stack: [".NET 8", "ASP.NET Core", "CQRS", "Event sourcing", "Redis", "WPF", "Next.js", "PHP 8", "MySQL", "WordPress", "Docker"],
    },
    {
      ...enProject("restaurants"),
      name: "Restauranter",
      tag: "Nettsider for restauranter · Frontend",
      summary: "Nettsider for lokale restauranter.",
      description:
        "Raske, mobilvennlige nettsider der menyen kommer først: hver rett med størrelser, priser og allergener, bildekaruseller, enkel kontakt og lett navigering på alle telefoner. Eksempelet er en pizzarestaurant med over 80 retter i 10 kategorier.",
    },
  ],

  coretrek: en.coretrek,

  clientWork: [
    {
      ...en.clientWork[0],
      name: "Internt CRM",
      summary: "Videreutviklet CRM med avanserte funksjoner.",
      description:
        "Videreutviklet og utvidet et eksisterende CRM på intranettet: søk, sortering og integrasjoner med tredjeparter (Visma og Moment).",
    },
    {
      ...en.clientWork[1],
      name: "Medlemskort",
      summary: "Medlemskort laget som bilde.",
      description: "En funksjon som lager et medlemskort som bilde ut fra medlemmets opplysninger.",
    },
    {
      ...en.clientWork[2],
      name: "Tredjepartsintegrasjoner",
      summary: "Integrasjoner med eksterne tjenester.",
      description: "Integrasjon med Webcruiter for å vise ledige stillinger.",
    },
    {
      ...en.clientWork[3],
      name: "Nye funksjoner",
      summary: "Verktøy for status på fergeruter.",
      description: "Nye funksjoner på intranett og nettside for å enkelt markere fergeruter som i eller ute av drift.",
    },
    {
      ...en.clientWork[4],
      name: "Bedre tilgjengelighet",
      summary: "Universell utforming av intranett og nettside.",
      description: "Rettet tilgjengelighetsproblemer etter WCAG-retningslinjene og bygde om flere skjemaer.",
    },
  ],

  timeline: [
    {
      kind: "work",
      title: "Frilans fullstack-utvikler",
      org: "Selvstendig næringsdrivende",
      period: "2024 – nå",
      text: "Designer, bygger og drifter komplette løsninger fra start til slutt: krav, arkitektur, utvikling, testing, lansering og vedlikehold. Nylig arbeid omfatter et komplett logistikksystem for et pakkeleveringsfirma, med en .NET 8-backend bygget på CQRS og event sourcing og en leveringsplattform i PHP som kjører som WordPress-utvidelse eller frittstående, pluss en læringsplattform for barn i React/TypeScript og nettsider for restauranter i Next.js. Jeg holder mitt eget arbeid til samme standard som i et team: versjonskontroll, CI, automatiske tester og tydelig dokumentasjon.",
    },
    {
      kind: "work",
      title: "Webutvikler",
      org: "CoreTrek AS",
      period: "feb. 2023 – feb. 2024",
      text: "Webutvikler med opplæring i jobben, hovedsakelig i rammeverket CorePublish, med kundeprosjekter, integrasjoner og supportoppgaver.",
    },
    {
      kind: "education",
      title: "Design og frontend-utvikling",
      org: "Podium AS",
      text: "Tre måneders kurs i UI/UX-design og frontend-utvikling med React, Vite og TypeScript.",
    },
    {
      kind: "education",
      title: "Fullstack-utvikling",
      org: "GET Academy",
      text: "Intensivt fullstack-program: JavaScript, React, C#, REST-API-er og SQL, gjennom praktiske prosjekter i team.",
    },
    {
      kind: "education",
      title: "Norsk og studiekompetanse",
      org: "Nordkjosbotn videregående skole",
      text: "Norsk og samfunnsfag, deretter studieforberedende med matematikk, naturfag og akademisk norsk.",
    },
    {
      kind: "education",
      title: "Elektronikk",
      org: "High School of Damascus, Syria",
      text: "Ingeniørassistent-utdanning i elektronikk, med grundige fag i kretsteori, digital elektronikk, fysikk, informatikk og programmering. Den ga meg et solid grunnlag i logisk tenkning, problemløsning og forståelse av komplekse systemer, som jeg bruker hver dag i programvareutvikling og i maskinvareprosjekter som BayBoard.",
    },
  ],

  services: {
    intro:
      "Jeg bygger og følger opp nettløsninger for bedrifter, organisasjoner og foreninger. Du får én utvikler som dekker hele løsningen, dokumenterer underveis og er der også etter lansering.",
    items: [
      {
        title: "Webapplikasjoner",
        icon: "desktop",
        text: "Raske, responsive webapper og dashbord i React, Next.js og TypeScript, fra den første skissen til et produkt brukerne dine stoler på hver dag.",
      },
      {
        title: "API-er og backend",
        icon: "network",
        text: "Sikre, ryddige API-er i .NET og PHP, med autentisering, solide datamodeller og en arkitektur som kan vokse med virksomheten.",
      },
      {
        title: "WordPress og PHP-plattformer",
        icon: "plug",
        text: "Egne WordPress-utvidelser og PHP-plattformer som gjør mer enn et tema kan, uten at du må bytte nettleverandør eller bygge siden på nytt.",
      },
      {
        title: "Universell utforming",
        icon: "access",
        text: "Grensesnitt laget etter WCAG-retningslinjene, med tastaturstøtte, god kontrast og skjemaer som fungerer for alle.",
      },
      {
        title: "Integrasjoner",
        icon: "link",
        text: "Kobler systemene dine til tjenestene du allerede bruker, som regnskaps- og rekrutteringssystemer, så dataene flyter uten manuelt arbeid.",
      },
      {
        title: "Vedlikehold og support",
        icon: "wrench",
        text: "Oppdateringer, feilrettinger, ytelsesforbedringer og nye funksjoner på eksisterende nettsider og systemer, med tydelig kommunikasjon og dokumentasjon underveis.",
      },
    ],
  },

  contact: {
    heading: "Jeg vil gjerne høre fra deg.",
    text: "Planlegger du et nytt produkt, trenger du hjelp med et eksisterende system, eller ser du etter en utvikler til teamet ditt? Send meg en kort e-post om hva du bygger, hvor du står i dag og tidsplanen din, så svarer jeg med hvordan jeg kan hjelpe.",
  },

  restaurantOffer: {
    eyebrow: "For restauranter",
    title: "Har du restaurant? La oss få menyen din på nett.",
    intro:
      "De fleste gjestene sjekker deg på mobilen før de kommer. Jeg lager nettsider for restauranter som gjør det første inntrykket godt, og jeg tar meg av alt fra design til lansering.",
    points: [
      { icon: "menu", title: "Menyen først", text: "Hver rett med størrelser, priser og allergener, lett å lese på alle skjermer." },
      { icon: "phone", title: "Laget for mobil", text: "Bygget for mobilen først, der de fleste gjestene dine ser den." },
      { icon: "map", title: "Lett å finne og kontakte", text: "Åpningstider, adresse, kart og knapper for å ringe eller sende melding med ett trykk." },
      { icon: "search", title: "Synlig på Google", text: "Raske sider med riktige titler, beskrivelser og bedriftsopplysninger." },
      { icon: "palette", title: "Ditt eget uttrykk", text: "Designet rundt restauranten din: dine farger, dine bilder, ikke en ferdig mal." },
      { icon: "refresh", title: "Alltid oppdatert", text: "Ny rett eller ny pris? Send meg en melding, så er det fikset." },
    ],
    cta: "Få en nettside til restauranten din",
    mailSubject: "Nettside til restauranten min",
    mailBody: "Hei Bayan,\n\nNavn på restauranten:\nHvor den ligger:\nHar dere nettside i dag?:\nHva ønsker dere på den nye siden?:\n",
  },

  navItems: [
    { id: "about", label: "Om meg" },
    { id: "projects", label: "Prosjekter" },
    { id: "experience", label: "Erfaring" },
    { id: "services", label: "Tjenester" },
    { id: "contact", label: "Kontakt" },
  ],

  ui: {
    skipToContent: "Hopp til innholdet",
    heroBadge: "Åpen for frilansoppdrag",
    heroHello: "Hei, jeg er",
    heroTaglineEnd: "Fra databasen og API-et til grensesnittet folk bruker hver dag.",
    heroSeeWork: "Se arbeidet mitt",
    heroContact: "Ta kontakt",
    scrollToAbout: "Gå til Om meg",
    aboutEyebrow: "Om meg",
    aboutTitle: "La meg presentere meg.",
    portraitOf: "Portrett av",
    seeItIn: "Se det i",
    projectsEyebrow: "Prosjekter",
    projectsTitle: "Hva jeg bygger, og hva jeg har bygget.",
    projectsIntro:
      "Det meste av arbeidet mitt i dag ligger i private repoer. Her ser du hvordan alt henger sammen, og hva hvert prosjekt dekker.",
    liveExample: "Se et levende eksempel",
    clientWorkTitle: "Kundeprosjekter",
    clientWorkText: "Prosjekter levert for kunder som webutvikler i CoreTrek.",
    screenshotAlt: {
      abjad: "En læringsplattform for barn, på datamaskin og mobil",
      restaurants: "En nettside jeg har laget for en restaurant, på datamaskin og mobil",
    },
    mapLabel: "Kart over prosjektene mine, kundearbeidet i CoreTrek og teknologiene bak dem",
    mapHintWide: "Hold musepekeren over et prosjekt for å følge det, dra punktene rundt, klikk for å åpne",
    mapHintTall: "Trykk på et punkt for å se navnet, trykk igjen for å åpne det. Dra punktene rundt.",
    mapClientWork: "Kundearbeid i CoreTrek",
    showDetails: "vis detaljer",
    experienceEyebrow: "Erfaring og utdanning",
    experienceTitle: "Mer om bakgrunnen min.",
    servicesEyebrow: "Tjenester",
    servicesTitle: "Hva kan jeg gjøre for deg?",
    contactEyebrow: "Kontakt",
    emailMe: "Send meg en e-post",
    copyEmail: "Kopier e-postadressen",
    emailCopied: "E-postadressen er kopiert",
    openMenu: "Åpne menyen",
    closeMenu: "Lukk menyen",
    mainNav: "Hovedmeny",
    toLight: "Bytt til lyst tema",
    toDark: "Bytt til mørkt tema",
    language: "Språk",
    readMore: "Les mer",
    restaurantsMore: "Alt om nettsider for restauranter",
    backHome: "Tilbake til porteføljen",
    techStack: "Teknologier",
    breadcrumb: "Du er her",
  },

  landing: {
    restaurants: {
      navLabel: "Nettside for restaurant",
      metaTitle: "Nettside for restaurant med menyen på nett · Bayan Alghourani",
      metaDescription:
        "Raske, mobilvennlige nettsider for restauranter med hele menyen, priser og allergener, åpningstider, kart og kontakt med ett trykk. Laget og holdt oppdatert av en frilansutvikler.",
      eyebrow: "Nettsider for restauranter",
      title: "En nettside for restauranten din, med menyen først.",
      intro:
        "De fleste gjestene sjekker deg på mobilen før de kommer. Jeg lager raske og pene nettsider for restauranter med hele menyen, priser og allergener, og jeg tar meg av alt fra design til lansering og oppdateringer.",
      cta: "Få en nettside til restauranten din",
      mailSubject: "Nettside til restauranten min",
      mailBody: "Hei Bayan,\n\nNavn på restauranten:\nHvor den ligger:\nHar dere nettside i dag?:\nHva ønsker dere på den nye siden?:\n",
      featuresTitle: "Dette får du",
      features: [
        { icon: "menu", title: "Menyen først", text: "Hver rett med størrelser, priser og allergener, lett å lese på alle skjermer." },
        { icon: "phone", title: "Laget for mobil", text: "Bygget for mobilen først, der de fleste gjestene dine ser den." },
        { icon: "map", title: "Lett å finne og kontakte", text: "Åpningstider, adresse, kart og knapper for å ringe eller sende melding med ett trykk." },
        { icon: "search", title: "Synlig på Google", text: "Raske sider med riktige titler, beskrivelser og bedriftsopplysninger." },
        { icon: "palette", title: "Ditt eget uttrykk", text: "Designet rundt restauranten din: dine farger, dine bilder, ikke en ferdig mal." },
        { icon: "refresh", title: "Alltid oppdatert", text: "Ny rett eller ny pris? Send meg en melding, så er det fikset." },
      ],
      stepsTitle: "Slik foregår det",
      steps: [
        { title: "En kort prat", text: "Du forteller om restauranten, menyen og hva du vil at gjestene skal finne." },
        { title: "Design og meny", text: "Du sender meny, bilder og åpningstider. Jeg designer siden rundt restauranten din og bygger den." },
        { title: "Prøv den på mobilen", text: "Du tester siden på din egen mobil og sier fra om endringer, til du er fornøyd." },
        { title: "Live, og alltid oppdatert", text: "Siden går live på din adresse. Ny rett eller ny pris? Send meg en melding, så er det gjort." },
      ],
      faqTitle: "Spørsmål restauranteiere stiller",
      faq: [
        {
          q: "Hva koster en nettside for restaurant?",
          a: "Det kommer an på hvor stor menyen er, hvor mange språk du vil ha og eventuelle ekstra ønsker. Send meg litt informasjon om restauranten, så svarer jeg med en pris.",
        },
        {
          q: "Hvor lang tid tar det?",
          a: "Vanligvis noen uker. Mesteparten av tiden går med til å få på plass meny, bilder og tekster, så det kan gå raskere hvis du har dem klare.",
        },
        {
          q: "Kan jeg endre menyen og prisene senere?",
          a: "Ja. Send meg endringen, så oppdaterer jeg den for deg. Vil du heller endre menyen selv, kan jeg sette opp det også.",
        },
        {
          q: "Kan menyen vise allergener?",
          a: "Ja. Hver rett kan vise allergener og størrelser, tydelig og likt på hele menyen.",
        },
        {
          q: "Kan gjestene bestille på nett?",
          a: "Siden kan lenke rett til bestillings- eller leveringstjenesten du allerede bruker, så gjestene finner den med ett trykk.",
        },
        {
          q: "Blir restauranten synlig på Google?",
          a: "Siden er laget for å bli funnet: raske sider, riktige titler og beskrivelser, og åpningstider og kontaktinfo i en form Google forstår.",
        },
      ],
      closingTitle: "Klar for å få menyen på nett?",
      closingText: "Send meg en kort e-post om restauranten din. Jeg svarer med hvordan jeg ville løst det og hva det koster.",
    },
    logistics: {
      navLabel: "Leveringssystem",
      metaTitle: "Leverings- og logistikksystem for budfirmaer · Bayan Alghourani",
      metaDescription:
        "Et komplett system for pakkelevering: bestillinger, ruter, sjåfører, lager og pakkesporing for kundene. Kjører som WordPress-utvidelse eller frittstående, med .NET-API for større oppsett.",
      eyebrow: "Leverings- og logistikksystemer",
      title: "Ett system for hele leveringsflyten.",
      intro:
        "Fra bestillingen til kundens dør: ett system for kontoret, lageret, sjåførene og kundene dine. Jeg har bygget det for et pakkeleveringsfirma, og jeg kan tilpasse det til måten dere jobber på.",
      cta: "Fortell meg om firmaet ditt",
      mailSubject: "Leveringssystem for firmaet vårt",
      mailBody: "Hei Bayan,\n\nFirmanavn:\nHva vi leverer:\nAntall sjåfører:\nHva vi bruker i dag:\nHva vi trenger:\n",
      featuresTitle: "Dette gjør systemet",
      features: [
        { icon: "package", title: "Bestillinger og forhandlere", text: "Registrer bestillinger og forhandlerne som sender dem, med priser, status og full historikk på ett sted." },
        { icon: "route", title: "Ruter og sjåfører", text: "Planlegg ruter, fordel sjåfører og vit alltid hvor hver pakke er." },
        { icon: "phone", title: "Sjåførvisning på mobilen", text: "Sjåførene ser stoppene sine, oppdaterer status og bekrefter leveringer fra mobilen." },
        { icon: "link", title: "Sporingslenke til kundene", text: "Hver kunde får en privat sporingslenke. Ingen app og ingen innlogging." },
        { icon: "warehouse", title: "Lager og kontor", text: "Egne sider for lageransatte og kontoret, som viser det hver rolle trenger." },
        { icon: "plug", title: "Passer oppsettet ditt", text: "Kjører som utvidelse på WordPress-siden din eller frittstående på en hvilken som helst PHP-server, med .NET-API for større oppsett." },
        { icon: "shield", title: "Sikkert, med full historikk", text: "Innlogging med roller, databaseoppdateringer som kjører trygt av seg selv, og full historikk over hver endring." },
        { icon: "layers", title: "Kobles til systemene dine", text: "Et REST-API lar det snakke med nettsiden, nettbutikken eller regnskapet ditt." },
      ],
      stackTitle: "Bygget med",
      stack: [".NET 8", "ASP.NET Core", "CQRS", "Event sourcing", "Redis", "JWT", "WPF", "PHP 8", "MySQL", "WordPress", "Next.js", "Docker"],
      stepsTitle: "Slik jobber vi sammen",
      steps: [
        { title: "Slik jobber dere i dag", text: "Vi går gjennom bestillinger, ruter, sjåfører og kunder, og hva som bremser dere." },
        { title: "Tilpasset dere", text: "Jeg tilpasser systemet til prisene, sonene, statusene og arbeidsmåten deres." },
        { title: "Testet med teamet", text: "Kontor, lager og sjåfører prøver det med ekte bestillinger før noe endres." },
        { title: "Live, med support", text: "Vi bytter over, og jeg er der for feilrettinger, nye funksjoner og spørsmål." },
      ],
      faqTitle: "Vanlige spørsmål",
      faq: [
        {
          q: "Er dette et ferdig produkt eller bygget fra bunnen av?",
          a: "Kjernen er allerede bygget. Jeg tilpasser den til rutene, prisene og arbeidsflyten deres, så dere får et system som passer uten å starte fra null.",
        },
        {
          q: "Kan det brukes sammen med nettsiden vi har i dag?",
          a: "Ja. Det kan kjøre som utvidelse på en WordPress-side, eller frittstående på en hvilken som helst PHP-server, uten at dere må flytte nettsiden.",
        },
        {
          q: "Trenger kundene våre en app?",
          a: "Nei. Hver kunde får en privat sporingslenke som åpnes i hvilken som helst nettleser.",
        },
        {
          q: "Kan det kobles til andre systemer vi bruker?",
          a: "Ja. Systemet har et REST-API, så det kan utveksle data med nettsiden, nettbutikken, regnskapet eller andre verktøy.",
        },
        {
          q: "Hva koster det?",
          a: "Det kommer an på hvor mye som må tilpasses og hvor mange som skal bruke det. Fortell meg om firmaet ditt, så kommer jeg tilbake med et forslag.",
        },
      ],
      closingTitle: "La oss snakke om leveringsflyten deres.",
      closingText: "Send meg en kort e-post om firmaet og hva dere trenger. Jeg svarer med hvordan systemet kan hjelpe.",
    },
  },
};

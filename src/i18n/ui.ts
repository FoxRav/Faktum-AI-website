import type { Locale } from './config';
import { categoryPath, contactPath, homePath } from './paths';

export const ui = {
  fi: {
    navHome: 'Etusivu',
    navNews: 'Uutiset',
    navAnalysis: 'Analyysit',
    navTools: 'Työkalut',
    navInterviews: 'Haastattelut',
    navProjects: 'Projektit',
    navAbout: 'Tietoa',
    navTopics: 'Aiheet',
    tabAll: 'Kaikki',
    latestFeed: 'Uusimmat julkaisut',
    featuredBadge: 'Päänosto',
    readArticle: 'Lue artikkeli',
    footerTagline: 'Ohjelmistoja ja automaatiota tilaustyönä projektinjohdosta käyttöönottoon.',
    footerContent: 'Sisältö',
    footerServices: 'Syötteet ja indeksit',
    footerRss: 'RSS-syöte',
    footerLlm: 'LLM-indeksi',
    relatedTitle: 'Liittyvät artikkelit samasta aiheesta',
    emptyArticles: 'Ei julkaistuja artikkeleita vielä.',
    emptyCategory: 'Ei julkaisuja tässä kategoriassa.',
    visitCounterLoading: 'Luettu …',
    visitCounterRead: 'Luettu {count} kertaa',
    topicsTitle: 'Aiheet',
    topicsLead: 'Artikkelit ryhmiteltynä avainsanoihin.',
    topicsBack: '← Kaikki aiheet',
    topicArticles: 'artikkelia',
    enNoArticles:
      'Englanninkielisiä artikkeleita ei vielä ole. Lue suomeksi:',
    switchToFi: 'Vaihda suomeksi',
    switchToEn: 'Switch to English',
    langFi: 'Suomi',
    langEn: 'English',
    homeMetaTitle: 'FaktumAI | Ohjelmistoja ja automaatiota tilaustyönä',
    homeMetaDescription:
      'FaktumAI on pieni ohjelmistotalo. Teemme ohjelmistoja ja automaatiota tilaustyönä. Hoidamme projektinjohdon, suunnittelun, koodauksen ja käyttöönoton.',
    aboutTitle: 'Mikä FaktumAI on?',
    aboutMetaDescription:
      'FaktumAI toteuttaa ohjelmistoja tilaustyönä ja kehittää omia tuotteita. Osaamisemme yhdistää ohjelmistokehityksen, insinöörityön ja projektinjohdon.',
    listingAnalysis: 'Syvällisiä analyyseja AI-markkinoista, infrastruktuurista ja liiketoimintamalleista.',
    listingNews: 'FaktumAI:n uutiset, analyysit, haastattelut ja työkaluarviot – uusimmat ensin.',
    landingEyebrow: 'FaktumAI · Pieni ohjelmistotalo',
    landingHeading: 'Ohjelmistoja',
    landingAccent: 'tilaustyönä',
    landingLead: 'Rakennamme verkkopalveluja, sovelluksia ja automaatioita yrityksille ja organisaatioille.',
    landingSupporting:
      'Voit tilata yhden integraation tai koko toteutuksen. Vastaamme projektinjohdosta, koodauksesta, testauksesta ja käyttöönotosta.',
    ctaProjects: 'Katso toteutuksia',
    ctaContact: 'Kerro projektistasi',
    navServices: 'Palvelut',
    navContact: 'Ota yhteyttä',
    servicePlanning: 'Projektinjohto ja suunnittelu',
    servicePlanningBody:
      'Rajaamme työn, valitsemme tekniikan ja suunnittelemme aikataulun. Voimme myös ohjata jo käynnissä olevaa hanketta.',
    serviceDevelopment: 'Ohjelmistokehitys',
    serviceDevelopmentBody:
      'Toteutamme sisäisiä työkaluja, verkkopalveluja ja mobiilisovelluksia. Voimme rakentaa ensimmäisen version tai jatkaa nykyisen ohjelmiston kehitystä.',
    serviceAutomation: 'Integraatiot ja automaatio',
    serviceAutomationBody:
      'Yhdistämme järjestelmät rajapinnoilla. Voimme esimerkiksi siirtää tilaukset verkkokaupasta varastoon ilman käsin kopiointia.',
    projectStart: 'Näin pääsemme alkuun',
    projectQuestion: 'Mitä haluaisit saada aikaan?',
    projectBrief:
      'Kerro, kuka ohjelmistoa käyttää ja mikä työssä pitäisi muuttua. Lyhyt viesti riittää. Sovimme yhdessä, mitä ensimmäiseen versioon kuuluu ja miten sen toimivuus testataan.',
    projectsLabel: 'Projektit',
    projectsTitle: 'Tuotteet ja toteutukset',
    projectsLead: 'Kehitämme tilaustöiden rinnalla omia tuotteita. Tutustu siihen, miten ne toimivat ja missä vaiheessa kehitys on.',
    featuredTitle: 'Käytössä olevia ohjelmistoja',
    featuredLead: 'Kehitämme tilaustöiden rinnalla omia tuotteita. Näissä kolmessa sovelluksessa automatisoimme puheen tekstitystä, uutisten julkaisua ja verkkokaupan hinnoittelua.',
    rssTitle: 'FaktumAI tekee ohjelmistoja tilaustyönä',
    rssIntro: 'Tilaa projektinjohto, yksittäinen työvaihe tai koko ohjelmiston toteutus. Kerro tarpeestasi Marko Virralle osoitteeseen marko@faktum-ai.com.',
    latestNewsTitle: 'Uusimmat uutiset',
    allNews: 'Kaikki uutiset →',
    aboutLead:
      'FaktumAI on pieni ohjelmistotalo. Teemme ohjelmistoja ja automaatiota tilaustyönä sekä kehitämme omia tuotteita. Meiltä voit tilata koko projektin tai apua yksittäiseen työvaiheeseen.',
    listingInterviews: 'Haastattelutiivistelmiä suomalaisesta ja kansainvälisestä AI-kentästä.',
    listingTools: 'AI-työkalujen arvioita ja käytännön näkökulmia rakentajille.',
    footerLegal: 'Lakiasiat',
    footerPrivacy: 'Tietosuoja',
    footerCookies: 'Evästeet',
    footerEditorial: 'Toimitus & AI',
    footerContact: 'Yhteystiedot',
    sourcesTitle: 'Lähteet',
    keyClaimsTitle: 'Keskeiset väitteet',
    keyTakeawaysDefault: 'Tärkeimmät nostot',
    draftBadge: 'Luonnos',
    factCheckNote:
      'FaktumAI huomio: Tämä artikkeli perustuu listattuihin lähteisiin. Kohdat, joita ei ole voitu vahvistaa riippumattomasta lähteestä, on merkitty epävarmoiksi.',
    navAriaLabel: 'Päänavigaatio',
    langSwitcherAriaLabel: 'Kieli',
    categoriesAriaLabel: 'Sisältövälilehdet',
    tagListAriaLabel: 'Aiheet',
    breadcrumbAriaLabel: 'Murupolku',
    barChartFallback: 'Pylväskaavio',
  },
  en: {
    navHome: 'Home',
    navNews: 'News',
    navAnalysis: 'Analysis',
    navTools: 'Tools',
    navInterviews: 'Interviews',
    navProjects: 'Projects',
    navAbout: 'About',
    navTopics: 'Topics',
    tabAll: 'All',
    latestFeed: 'Latest publications',
    featuredBadge: 'Featured',
    readArticle: 'Read article',
    footerTagline: 'Custom software and automation, from project management to deployment.',
    footerContent: 'Content',
    footerServices: 'Feeds and indexes',
    footerRss: 'RSS feed',
    footerLlm: 'LLM index',
    relatedTitle: 'Related articles on the same topic',
    emptyArticles: 'No published articles yet.',
    emptyCategory: 'No articles in this category.',
    visitCounterLoading: 'Read …',
    visitCounterRead: 'Read {count} times',
    topicsTitle: 'Topics',
    topicsLead: 'Articles grouped by keywords.',
    topicsBack: '← All topics',
    topicArticles: 'articles',
    enNoArticles: 'No English articles yet. Read in Finnish:',
    switchToFi: 'Vaihda suomeksi',
    switchToEn: 'Switch to English',
    langFi: 'Suomi',
    langEn: 'English',
    homeMetaTitle: 'FaktumAI | Custom software development and automation',
    homeMetaDescription:
      'FaktumAI is a small software company. We build custom software and automate workflows, from project planning and management to coding and deployment.',
    aboutTitle: 'What is FaktumAI?',
    aboutMetaDescription:
      'FaktumAI builds custom software for clients and develops its own products. Our experience spans software development, engineering and project management.',
    listingAnalysis: 'In-depth analysis of AI markets, infrastructure, and business models.',
    listingNews: 'FaktumAI news, analysis, interviews, and tool reviews — newest first.',
    listingInterviews: 'Interview summaries from the Finnish and global AI field.',
    listingTools: 'AI tool reviews and practical perspectives for builders.',
    landingEyebrow: 'FaktumAI · Small software company',
    landingHeading: 'Custom software',
    landingAccent: 'and automation',
    landingLead: 'We build web services, mobile apps and tools that automate everyday work.',
    landingSupporting:
      'Hire us for one integration or the entire project. We manage the work, write and test the code, and deploy the software.',
    ctaProjects: 'See our work',
    ctaContact: 'Tell us about your project',
    navServices: 'Services',
    navContact: 'Contact us',
    servicePlanning: 'Project management and design',
    servicePlanningBody:
      'We define the scope, choose the technology and plan the schedule. We can also manage a project already in progress.',
    serviceDevelopment: 'Software development',
    serviceDevelopmentBody:
      'We build internal tools, web services and mobile apps. We can deliver a first working version or extend your existing software.',
    serviceAutomation: 'Integration and automation',
    serviceAutomationBody:
      'We connect systems through APIs. For example, orders can pass directly from your online store to the warehouse without manual data entry.',
    projectStart: 'Getting started',
    projectQuestion: 'What would you like to achieve?',
    projectBrief:
      'Tell us who will use the software and what you want to change about how they work. A short email is enough. Together we’ll agree on the scope of the first version and how to test it.',
    projectsLabel: 'Projects',
    projectsTitle: 'Products and projects',
    projectsLead: 'Alongside client work, we develop our own products. See how each one works and where it is in development.',
    featuredTitle: 'Software in use',
    featuredLead: 'Alongside client work, we build our own products. These three applications automate live captioning, news publishing and sale pricing.',
    rssTitle: 'Hire FaktumAI for custom software development',
    rssIntro: 'Hire us to manage a project, build a specific feature or deliver a complete application. Contact Marko Virta at marko@faktum-ai.com.',
    latestNewsTitle: 'Latest news',
    allNews: 'All news →',
    aboutLead:
      'FaktumAI is a small software company. We build custom software and automate workflows for clients while developing our own products. You can hire us for a specific task or an entire project.',
    footerLegal: 'Legal',
    footerPrivacy: 'Privacy',
    footerCookies: 'Cookies',
    footerEditorial: 'Editorial & AI',
    footerContact: 'Contact',
    sourcesTitle: 'Sources',
    keyClaimsTitle: 'Key claims',
    keyTakeawaysDefault: 'Key takeaways',
    draftBadge: 'Draft',
    factCheckNote:
      'FaktumAI note: This article is based on the listed sources. Points that could not be verified from an independent source are marked as uncertain.',
    navAriaLabel: 'Main navigation',
    langSwitcherAriaLabel: 'Language',
    categoriesAriaLabel: 'Content tabs',
    tagListAriaLabel: 'Topics',
    breadcrumbAriaLabel: 'Breadcrumbs',
    barChartFallback: 'Bar chart',
  },
} as const;

export type UiKey = keyof (typeof ui)['fi'];

export function t(locale: Locale, key: UiKey): string {
  return ui[locale][key];
}

export interface NavItem {
  href: string;
  label: string;
  highlight?: boolean;
  /** Other path prefixes that belong to the same tab. */
  also?: string[];
}

export function getNavItems(locale: Locale): NavItem[] {
  return [
    { href: `${homePath(locale)}#${locale === 'fi' ? 'palvelut' : 'services'}`, label: t(locale, 'navServices') },
    { href: categoryPath(locale, 'projects'), label: t(locale, 'navProjects') },
    { href: categoryPath(locale, 'about'), label: t(locale, 'navAbout') },
    { href: categoryPath(locale, 'news'), label: t(locale, 'navNews') },
    // The public money section is published in Finnish only.
    ...(locale === 'fi' ? [{ href: '/julkinen-raha/', label: 'Julkinen raha', also: ['/varha/'] }] : []),
    { href: contactPath(locale), label: t(locale, 'navContact'), highlight: true },
  ];
}

export function getFeedTabs(locale: Locale) {
  const isFi = locale === 'fi';
  return [
    { href: categoryPath(locale, 'news'), label: t(locale, 'tabAll'), filter: 'all' },
    { href: `${categoryPath(locale, 'news')}?filter=${isFi ? 'uutiset' : 'news'}`, label: t(locale, 'navNews'), filter: isFi ? 'uutiset' : 'news' },
    { href: categoryPath(locale, 'interviews'), label: t(locale, 'navInterviews'), filter: 'interviews' },
    { href: categoryPath(locale, 'tools'), label: t(locale, 'navTools'), filter: 'tools' },
  ];
}

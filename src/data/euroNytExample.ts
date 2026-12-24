// EuroNyt, 24 December 2026, story 7. The published headlines are kept here
// because the live site only builds a rolling window of recent editions.
// https://euronyt.eu/numerot/2026-12-24/09/ranska-aikaistaa-presidentinvaaleja-viikolla-jotta-ratkaisu/
export const headlines = [
  { lang: 'fi', name: 'Suomi', title: 'Ranska aikaistaa presidentinvaaleja viikolla, jotta ratkaisu ei osu vappuun' },
  { lang: 'en', name: 'English', title: 'France brings forward presidential vote by a week to keep the result clear of May Day' },
  { lang: 'de', name: 'Deutsch', title: 'Frankreich legt Präsidentschaftswahl um eine Woche vor, damit die Entscheidung nicht auf den 1. Mai fällt' },
  { lang: 'fr', name: 'Français', title: "La France avance l'élection présidentielle d'une semaine pour que le scrutin ne tombe pas le 1er-Mai" },
  { lang: 'es', name: 'Español', title: 'Francia adelanta las elecciones presidenciales una semana para que el desenlace no caiga en el Primero de Mayo' },
  { lang: 'it', name: 'Italiano', title: 'La Francia anticipa le presidenziali di una settimana per evitare che il ballottaggio cada a ridosso del Primo maggio' },
  { lang: 'pl', name: 'Polski', title: 'Francja przyspiesza wybory prezydenckie o tydzień, by wynik nie wypadł w Dniu Pracy' },
  { lang: 'nl', name: 'Nederlands', title: 'Frankrijk vervroegt presidentsverkiezingen een week, zodat de beslissing niet op 1 mei valt' },
  { lang: 'sv', name: 'Svenska', title: 'Frankrike tidigarelägger presidentvalet med en vecka så att avgörandet inte hamnar på första maj' },
  { lang: 'pt', name: 'Português', title: 'França antecipa eleição presidencial em uma semana para que o desfecho não caia no 1.º de Maio' },
  { lang: 'ru', name: 'Русский', title: 'Франция переносит президентские выборы на неделю раньше, чтобы второй тур не пришёлся на 1 Мая' },
];

// These are the three sources in the word-choice comparison, not the full list of nine.
export const sources = [
  {
    outlet: 'DR Nyheder',
    lang: 'da',
    phrase: '1. maj-uro',
    gloss: { fi: 'vapun levottomuudet', en: 'May Day unrest' },
    url: 'https://www.dr.dk/nyheder/seneste/frankrig-rykker-praesidentvalg-undgaa-1-maj-uro',
  },
  {
    outlet: 'NOS',
    lang: 'nl',
    phrase: 'beladen Dag van de Arbeid',
    gloss: { fi: 'latautunut työn päivä', en: 'a tense Labour Day' },
    url: 'https://nos.nl/l/2645169',
  },
  {
    outlet: 'UNIAN',
    lang: 'uk',
    phrase: 'першотравневих профспілкових маршів',
    gloss: { fi: 'ammattiliittojen vappumarssit', en: 'May Day trade union marches' },
    url: 'https://www.unian.ua/world/franciya-perenesla-prezidentski-vibori-na-tizhden-koli-vidbudetsya-golosuvannya-13601142.html',
  },
];

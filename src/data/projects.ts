import type { Locale } from '../i18n/config';
import type { ImageMetadata } from 'astro';
import sermovoxLogo from '../assets/sermovox-logo.png';
import euronytLogo from '../assets/euronyt-logo.png';
import { categoryPath, contactPath } from '../i18n/paths';

export type ProjectStatus = 'pilot' | 'development' | 'research' | 'live';

export interface ProjectImage {
  src: string;
  alt: string;
  background?: string;
  fit?: 'contain' | 'cover';
}

export interface ProjectCTA {
  heading: string;
  text?: string;
  label?: string;
  href?: string;
  variant?: 'primary' | 'secondary';
  contactText?: string;
}

export interface ProductionReference {
  sourceName: string;
  sourceUrl: string;
  linkLabel: string;
  heading: string;
  before: string[];
  now: string[];
}

export interface ProjectDetail {
  lead: string;
  commercialLead?: string;
  serviceLink?: { label: string; href: string };
  whatItIs: string;
  problem?: string;
  solution: string;
  solutionTitle?: string;
  steps?: { heading: string; items: { title: string; text: string }[] };
  conversation?: { heading: string; body: string[] };
  audience: string[];
  technical: string;
  technicalTitle?: string;
  automation?: { heading: string; body: string[] };
  currentState?: string;
  nextStep?: string;
  cta?: ProjectCTA;
  callout?: {
    id?: string;
    heading: string;
    body: string[];
    examples?: { title: string; text: string }[];
    cta?: ProjectCTA;
    contactText?: string;
  };
  productionReference?: ProductionReference;
  disclaimer?: string;
  vision?: {
    heading: string;
    body: string[];
  };
  commercialization?: {
    heading: string;
    body: string;
    items: string[];
  };
  data?: string[];
  dataPrinciple?: string;
  aiRole?: string;
  noPerformanceClaims?: boolean;
  privacy?: {
    heading: string;
    intro?: string[];
    deletionHeading: string;
    deletionBody: string[];
    nonTraditionalHeading: string;
    nonTraditionalBody: string[];
  };
  organisationDeployment?: {
    heading: string;
    body: string;
    items: string[];
    callout?: {
      heading: string;
      body: string;
    };
    cta: ProjectCTA;
  };
  pricing?: {
    title: string;
    price: string;
    license: string;
    body: string;
  };
  pricingIncludes?: {
    title: string;
    bullets: string[];
    callout: string;
  };
  hardware?: {
    body: string;
  };
  licenseSection?: {
    heading: string;
    body: string[];
  };
  updates?: {
    heading: string;
    body: string[];
  };
  support?: {
    heading: string;
    body: string[];
  };
  cloudOption?: {
    heading: string;
    body: string[];
  };
}

export interface ProjectLocale {
  title: string;
  description: string;
  status: string;
  imageAlt?: string;
  logoAlt?: string;
  detail: ProjectDetail;
}

export interface Project {
  id: string;
  slug: string;
  status: ProjectStatus;
  image: ProjectImage | null;
  logo?: ImageMetadata;
  locales: Record<Locale, ProjectLocale>;
}

export const projects: Project[] = [
  {
    id: 'sermovox',
    slug: 'sermovox',
    status: 'live',
    logo: sermovoxLogo,
    image: {
      src: '/images/projects/sermovox.webp',
      background: '#000000',
      alt: 'SermoVox Cloud — FaktumAI',
      fit: 'contain',
    },
    locales: {
      fi: {
        title: 'SermoVox Cloud',
        description: 'Puheen tekstitys ja käännös tilaisuuksiin. Pian myös kaksisuuntaisiin keskusteluihin ja kielen harjoitteluun puhelimella tai tabletilla.',
        status: 'Julkaistu pilvipalvelu',
        detail: {
          lead:
            'Ymmärrystä yli kielirajojen. SermoVox Cloud muuttaa puheen luettavaksi tekstiksi ja tuo käännöksen sen rinnalle.',
          serviceLink: {
            label: 'Tutustu SermoVox Cloudiin',
            href: 'https://sermovox.fi/',
          },
          whatItIs:
            'SermoVox Cloud on FaktumAI:n kehittämä selainpalvelu yhteisiin tilaisuuksiin ja ihmisten kohtaamiseen. Nykyisen esityskäytön rinnalle kehitetään parhaillaan mobiilia keskustelutilaa, joka avaa uusia mahdollisuuksia myös kielen harjoitteluun.',
          pricing: {
            title: 'Hinta',
            price: '4 €/tunti',
            license: 'Ei kuukausimaksua tai automaattista uusimista',
            body: 'Vähimmäisosto on 10 € eli 2 tuntia 30 minuuttia organisaation käyttöaikaa. Saldoa kuluu käynnistetyn puhejakson ajan, myös hiljaisuudessa. Kirjautuminen ja valmistelu eivät kuluta saldoa. Lopeta puhejakso tauon ajaksi.',
          },
          solutionTitle: 'Esityskäyttö tilaisuuksissa',
          solution:
            'Järjestäjä ohjaa palvelua tietokoneeltaan, ja yleisö seuraa tekstiä yhteiseltä näytöltä tai valkokankaalta. Ääni tuodaan mikrofonista tai tilan äänijärjestelmästä. Valitse käännöskieli ja avaa yleisönäkymä — ohjauspaneeli pysyy omalla näytölläsi. Käyttöön tarvitaan ajantasainen selain ja toimiva internetyhteys.',
          conversation: {
            heading: 'Keskustelutila puhelimelle ja tabletille — tulossa pian',
            body: [
              'Aseta laite kahden keskustelijan väliin ja puhu omaa kieltäsi. Tulevassa keskustelutilassa näytölle tulee ensin puhe alkuperäisellä kielellä ja sen alle käännös keskustelukumppanille. Kun toinen vastaa omalla kielellään, käännössuunta vaihtuu. Keskustelu voi edetä vuorotellen molempiin suuntiin.',
              'Toimintoa kehitetään arjen kohtaamisiin, asiakaspalveluun ja matkailuun. Kielen harjoittelussa omia lauseita voi kokeilla ja verrata niiden käännöksiä. Lapsille se tarjoaa leikkisän tavan tutustua sanoihin ja ilmaisuihin yhdessä.',
            ],
          },
          audience: [
            'Seurakunnat: saarnat, opetukset ja yhteiset kokoontumiset.',
            'Oppilaitokset ja kouluttajat: luennot, seminaarit ja koulutuspäivät.',
            'Yhdistykset ja yhteisöt: kokoukset ja jäsenillat.',
            'Tapahtumajärjestäjät: esitykset ja yleisötilaisuudet.',
          ],
          technicalTitle: 'Puheaineiston käsittely',
          technical:
            'Ääni ja tunnistettu teksti käsitellään OpenAI:n palvelussa, myös mahdollisesti EU- ja ETA-alueen ulkopuolella. Järjestäjä huolehtii oikeudesta käsitellä aineistoa ja osallistujien informoinnista.\n\nPuhejakson tekstin voi ladata TXT-tiedostona viiden minuutin ajan lopettamisesta. SermoVox ei ylläpidä pysyvää ääni- tai tekstitysarkistoa. Uloskirjautuminen tai kirjautumisen päättyminen poistaa istuntotekstin palvelusta. Tämä ei koske OpenAI:n tietojen säilytystä eikä tili-, maksu- ja käyttötietoja. Ajantasaiset tietosuojatiedot ovat palvelussa.',
          callout: {
            heading: 'Asiakaskohtaiset ratkaisut',
            body: [
              'FaktumAI voi mukauttaa SermoVox-järjestelmän asiakkaan toimintatapoihin ja käyttöympäristöön erillisellä sopimuksella. Ratkaisu voidaan suunnitella esimerkiksi poliisin, kuntien, valtionhallinnon tai yritysten sisäiseen käyttöön.',
              'Toiminnot, integraatiot sekä tietosuoja- ja tietoturvavaatimukset määritellään yhdessä asiakkaan kanssa. Toteutuksen laajuudesta ja hinnoittelusta sovitaan erikseen.',
            ],
            cta: {
              heading: 'Keskustellaan organisaatiosi tarpeista',
              label: 'Keskustellaan organisaatiosi tarpeista',
              href: contactPath('fi'),
            },
          },
          cta: {
            heading: 'Aloita SermoVoxin käyttö',
            label: 'Luo tili ja osta käyttöaikaa',
            href: 'https://app.sermovox.fi/register?lang=fi',
          },
        },
      },
      en: {
        title: 'SermoVox Cloud',
        description: 'Speech captions and translation for events. Coming soon: two-way conversations and language practice on phones and tablets.',
        status: 'Live cloud service',
        detail: {
          lead:
            'Understanding across language barriers. SermoVox Cloud turns speech into readable text and displays a translation alongside it.',
          serviceLink: {
            label: 'Explore SermoVox Cloud',
            href: 'https://sermovox.fi/en/',
          },
          whatItIs:
            'SermoVox Cloud is a browser-based service developed by FaktumAI for shared events and personal encounters. A mobile conversation mode is being developed alongside the current presentation mode, opening up new opportunities for language practice.',
          pricing: {
            title: 'Pricing',
            price: '€4/hour',
            license: 'No monthly fee or automatic renewal',
            body: 'The minimum purchase is €10 for 2 hours 30 minutes of usage time for your organisation. Your balance is used throughout an active speech session, including silence. Signing in and preparation do not use your balance. Stop the session during breaks.',
          },
          solutionTitle: 'Presentation mode for events',
          solution:
            'The organiser controls the service from their computer, while the audience follows the text on a shared screen or projector. Audio comes from a microphone or the venue’s sound system. Choose a translation language and open the audience view, keeping the controls on your own screen. You need an up-to-date browser and an internet connection.',
          conversation: {
            heading: 'Conversation mode for phones and tablets — coming soon',
            body: [
              'Place the device between two people and speak your own language. In the upcoming conversation mode, the screen will first show the speech in its original language, followed by a translation for the other person. When they reply in their language, the translation direction reverses. The conversation can continue in both directions, one turn at a time.',
              'The feature is being developed for everyday encounters, customer service and travel. For language practice, people can try their own sentences and compare translations. Children can also explore words and expressions together through play.',
            ],
          },
          audience: [
            'Churches: sermons, teaching and shared gatherings.',
            'Educational institutions and trainers: lectures, seminars and training days.',
            'Associations and communities: meetings and member events.',
            'Event organisers: presentations and public gatherings.',
          ],
          technicalTitle: 'Handling speech content',
          technical:
            'Audio and recognised text are processed by OpenAI, potentially outside the EU and EEA. The organiser is responsible for having the right to process the content and informing participants.\n\nSession text can be downloaded as a TXT file for five minutes after stopping. SermoVox does not maintain a permanent audio or caption archive. Signing out or the end of your authenticated session removes the session text from the service. This does not apply to OpenAI’s data retention or account, payment and usage records. Current privacy information is available in the service.',
          callout: {
            heading: 'Solutions tailored to your organisation',
            body: [
              'Under a separate agreement, FaktumAI can adapt SermoVox to the customer’s workflows and operating environment. A solution can be designed for internal use by organisations such as police services, municipalities, government agencies or businesses.',
              'Features, integrations, privacy and security requirements are defined together with the customer. The scope and pricing of the implementation are agreed separately.',
            ],
            cta: {
              heading: 'Discuss your organisation’s needs',
              label: 'Discuss your organisation’s needs',
              href: contactPath('en'),
            },
          },
          cta: {
            heading: 'Start using SermoVox',
            label: 'Create an account and buy usage time',
            href: 'https://app.sermovox.fi/register?lang=en',
          },
        },
      },
    },
  },
  {
    id: 'euronyt',
    slug: 'euronyt',
    status: 'live',
    logo: euronytLogo,
    image: {
      src: '/images/projects/euronyt.webp',
      background: '#141412',
      alt: 'EuroNyt',
      fit: 'contain',
    },
    locales: {
      fi: {
        title: 'EuroNyt',
        description: 'EuroNyt julkaisee aamun uutiset täysin automaattisesti 11 kielellä. Samalla tekniikalla voimme automatisoida yrityksesi tiedonkeruun.',
        status: 'Julkaistu uutispalvelu',
        imageAlt: 'EuroNyt – eurooppalainen uutispalvelu 11 kielellä',
        logoAlt: 'EuroNyt-logo',
        detail: {
          lead: 'EuroNytin aamunumero syntyy täysin automaattisesti. Järjestelmä kerää uutisia 15 maasta, vertailee lähteitä ja julkaisee jutut 11 kielellä.',
          commercialLead: 'FaktumAI rakentaa tilaustyönä työkaluja tiedonkeruuseen, verkkosivujen kaapimiseen ja tiedonlouhintaan.',
          serviceLink: {
            label: 'Automatisoi tiedonkeruu',
            href: '#tiedonkeruu',
          },
          whatItIs: 'Miksi Ranska aikaisti presidentinvaalejaan viikolla? Tanskan DR nosti esiin vapun levottomuudet, ukrainalainen UNIAN ammattiliittojen marssit. EuroNytin jouluaaton jutussa lukija näki, miten sanavalinnat erosivat.',
          steps: {
            heading: 'Näin Ranskan vaaliuutinen syntyi',
            items: [
              {
                title: 'Ohjelma keräsi aineiston',
                text: 'EuroNyt poimi DR:n ja muiden medioiden julkisista uutissyötteistä otsikot, lyhyet ingressit, julkaisuajat ja linkit. Sama linkki otettiin mukaan vain kerran. Aamunumeron 24.12.2026 aineistossa oli 1 127 uutista 52 mediasta ja 15 maasta.',
              },
              {
                title: 'Tekoäly yhdisti uutiset aiheittain',
                text: 'Tekoäly valitsi seitsemän aihetta. Se suosi aiheita, joista uutisoitiin monessa maassa. Vaalijuttuun se kokosi yhdeksän lähdejuttua kahdeksasta mediasta ja kuudesta maasta.',
              },
              {
                title: 'Tekoäly kirjoitti jutun suomeksi',
                text: 'Vaalipäivistä kertova avauskappale perustui neljään lähteeseen. Seuraavassa kappaleessa tekoäly selitti vapun merkityksen. Se poimi myös DR:n ilmauksen ”1. maj-uro” sanavertailuun ja selitti sen suomeksi.',
              },
              {
                title: 'Ohjelma tarkisti viitteet ja sanavalinnat',
                text: 'Ohjelma varmisti, että jokaisella kappaleella oli lähdeviite ja että ”1. maj-uro” löytyi DR:n omasta syötteestä. Jos ilmaus puuttuu lähteen otsikosta ja ingressistä, ohjelma poistaa sen vertailusta.',
              },
              {
                title: 'Juttu sai kymmenen käännöstä ja kuvituksen',
                text: 'Tekoäly käänsi jutun ja piirsi satiirisen sarjakuvan. Ohjelma tarkisti käännösten rakenteen ja liitti kaikkiin kieliversioihin samat lähdelinkit.',
              },
              {
                title: 'Juttu päätyi verkkoon ja uutiskirjeeseen',
                text: 'EuroNyt julkaisi numeron verkossa, päivitti RSS-syötteet ja ilmoitti uusista sivuista hakukoneille. Vaalijuttu oli mukana suomenkielisessä uutiskirjeessä. Facebookissa ja Blueskyssa järjestelmä jakoi numeron pääjutun.',
              },
            ],
          },
          solutionTitle: 'Mitä ihminen päättää?',
          solution: 'Ihminen valitsee seurattavat mediat, määrittelee julkaisusäännöt ja päättää, mitkä työvaiheet automatisoidaan. Hän myös valvoo keskustelua. Yksittäiset jutut julkaistaan ilman ihmisen ennakkohyväksyntää.',
          audience: [
            'Lukija voi verrata eri maiden uutisointia omalla kielellään.',
            'Toimittaja tai viestijä voi siirtyä jutusta suoraan alkuperäisiin lähteisiin.',
            'Opettaja voi havainnollistaa, miten sanavalinnat vaikuttavat uutisen sävyyn.',
          ],
          technicalTitle: 'Missä automaation rajat kulkevat?',
          technical: 'Ohjelma tarkistaa lähdeviitteet ja sanavertailun ilmaukset. Se ei pysty ratkaisemaan, onko väite tosi tai tulkinta oikea. Lukija pääsee jokaisen kappaleen alta alkuperäisiin juttuihin, ja korjaukset näkyvät numeron yhteydessä.\n\nKappale jää pois, jos sillä ei ole kelvollista lähdeviitettä. Jos uutisia on alle 30 tai yksikään juttu ei läpäise tarkistuksia, edellinen numero jää näkyviin. Kuvituksen epäonnistuminen ei estä julkaisua.',
          callout: {
            id: 'tiedonkeruu',
            heading: 'Mitä tietoa keräät yhä käsin?',
            body: [
              'EuroNyt lukee uutissyötteitä. Yrityksellesi voimme rakentaa järjestelmän, joka poimii tiedot sovituilta verkkosivuilta, rajapinnoista tai omista tiedostoistasi. Sinä päätät, mistä muutoksista haluat tiedon ja kenelle se toimitetaan.',
            ],
            examples: [
              {
                title: 'Hintaseuranta',
                text: 'Ostaja saa ilmoituksen, kun tuotteen hinta tai saatavuus muuttuu toimittajan verkkosivuilla. Viestissä näkyvät vanha ja uusi tieto rinnakkain.',
              },
              {
                title: 'Tarjouspyynnöt',
                text: 'Myyntitiimi saa joka aamu listan yrityksen toimialaan ja alueeseen sopivista tarjouspyynnöistä määräaikoineen ja linkkeineen.',
              },
              {
                title: 'Raporttien vertailu',
                text: 'Johto näkee yhdestä koosteesta, missä toimipisteissä myynti jäi tavoitteesta ja kuinka paljon. Luvut poimitaan suoraan toimipisteiden raporteista.',
              },
            ],
            cta: {
              heading: 'Kerro, mitä tietoa tarvitset',
              label: 'Kerro, mitä tietoa tarvitset',
              href: contactPath('fi'),
            },
          },
          cta: {
            heading: 'Lue tämän päivän numero',
            text: 'Uusin numero ja viimeisten 14 päivän numerot ovat vapaasti luettavissa. Voit lukea EuroNytiä ilman tiliä tai tilata aamunumeron sähköpostiisi.',
            label: 'Avaa EuroNyt',
            href: 'https://euronyt.eu/',
          },
        },
      },
      en: {
        title: 'EuroNyt',
        description: 'EuroNyt publishes the morning news in 11 languages automatically. We can use the same technology to automate data collection for your business.',
        status: 'Live news service',
        imageAlt: 'EuroNyt – European news service in 11 languages',
        logoAlt: 'EuroNyt logo',
        detail: {
          lead: 'EuroNyt’s morning edition is fully automated. The system gathers news from 15 countries, compares coverage and publishes stories in 11 languages.',
          commercialLead: 'FaktumAI builds custom data collection, web scraping and data mining tools using the same technology.',
          serviceLink: {
            label: 'Automate data collection',
            href: '#data-collection',
          },
          whatItIs: 'Why did France move its presidential election forward by a week? Denmark’s DR highlighted the risk of unrest on May Day. Ukraine’s UNIAN focused on trade union marches. EuroNyt’s Christmas Eve story let readers compare the words each outlet used.',
          steps: {
            heading: 'How EuroNyt covered the French election',
            items: [
              {
                title: 'The software collected the news feeds',
                text: 'EuroNyt collected headlines, short summaries, timestamps and links from DR and other outlets’ public feeds. It removed duplicate links. The 24 December 2026 edition drew on 1,127 items from 52 outlets in 15 countries.',
              },
              {
                title: 'AI grouped reports across languages',
                text: 'AI chose seven topics, giving weight to how many countries covered each one. For the election story, it brought together nine reports from eight outlets in six countries.',
              },
              {
                title: 'AI drafted the story in Finnish',
                text: 'The opening paragraph on election dates drew on four sources. The next paragraph explained the significance of May Day. AI also picked out DR’s phrase “1. maj-uro” for comparison and explained it in Finnish.',
              },
              {
                title: 'The software checked references and wording',
                text: 'The software checked that each paragraph had a source and that “1. maj-uro” appeared in DR’s feed. It removes a phrase from the comparison if it cannot find it in the cited headline or summary.',
              },
              {
                title: 'AI translated and illustrated the story',
                text: 'AI translated the story into ten more languages and drew a satirical comic strip. The software checked the structure of each translation and kept the original links across all versions.',
              },
              {
                title: 'The story reached the web and the newsletter',
                text: 'EuroNyt published the edition online, updated its RSS feeds and notified search engines. The Finnish newsletter included the election story. The system shared the edition’s lead story on Facebook and Bluesky.',
              },
            ],
          },
          solutionTitle: 'What do people decide?',
          solution: 'People choose the outlets, set the editorial rules, decide which tasks to automate and moderate the comments. Individual stories go live without prior human approval.',
          audience: [
            'Readers can compare coverage from different countries in their own language.',
            'Journalists and communications teams can follow the links to the original reporting.',
            'Teachers can show how word choice changes the tone of a story.',
          ],
          technicalTitle: 'What are the limits of automation?',
          technical: 'The software checks citations and the exact wording of the phrases being compared. It cannot establish whether a claim is true or an interpretation is sound. Each paragraph links to the original reporting, and corrections appear with the edition.\n\nThe system drops paragraphs without a valid citation. If there are fewer than 30 news items or no story passes the checks, the previous edition stays online. A story can still run if its illustration fails.',
          callout: {
            id: 'data-collection',
            heading: 'What data do you still collect by hand?',
            body: [
              'EuroNyt reads news feeds. We can build a system for your business that extracts data from selected websites, APIs or your own files. You choose which changes matter and who should hear about them.',
            ],
            examples: [
              {
                title: 'Price monitoring',
                text: 'Buyers get an alert when a supplier changes a product’s price or availability on its website. The message shows the old and new details side by side.',
              },
              {
                title: 'Tender alerts',
                text: 'Each morning, the sales team gets a shortlist of tenders matching its industry and region, complete with deadlines and links.',
              },
              {
                title: 'Branch reports',
                text: 'One summary shows management which branches fell short of their sales targets and by how much. The figures come directly from branch reports.',
              },
            ],
            cta: {
              heading: 'Tell us what data you need',
              label: 'Tell us what data you need',
              href: contactPath('en'),
            },
          },
          cta: {
            heading: 'Read today’s edition',
            text: 'The latest edition and those of the past 14 days are open to everyone. Read EuroNyt without an account or subscribe to the morning email.',
            label: 'Open EuroNyt',
            href: 'https://euronyt.eu/en/',
          },
        },
      },
    },
  },
  {
    id: 'party-buddy',
    slug: 'party-buddy',
    status: 'development',
    image: {
      src: '/images/projects/party-buddy.webp',
      alt: 'Party Buddy – local event and meetup platform app icon',
      fit: 'contain',
    },
    locales: {
      fi: {
        title: 'Party Buddy',
        description: 'Paikallinen tapahtuma- ja kohtaamisalusta.',
        status: 'Suljettu testaus / julkaisuvalmistelu',
        detail: {
          lead:
            'Party Buddy on mobiilisovellus ihmisille, jotka haluavat löytää seuraa samasta kaupungista silloin, kun he ovat lähdössä ulos, tapahtumaan tai muuten tapaamaan uusia ihmisiä.',
          whatItIs:
            'Party Buddy rakentuu yksinkertaisen ajatuksen ympärille: kuka muu on liikkeellä juuri nyt?\n\nPalvelun tarkoituksena ei ole rakentaa uutta yleistä sosiaalisen median verkostoa. Party Buddy keskittyy lyhyen aikavälin kohtaamisiin ja siihen, että käyttäjä voi löytää muita samassa kaupungissa olevia ihmisiä, muodostaa kontaktin ja sopia tapaamisesta.',
          problem:
            'Nykyiset sosiaalisen median palvelut perustuvat usein pitkäikäisiin profiileihin, seuraajaverkostoihin ja jatkuvaan sisällön julkaisemiseen. Ne eivät ratkaise kovin hyvin yksinkertaista tilannetta: käyttäjä haluaisi tänään lähteä ulos, mutta ei tiedä, kuka muu on liikkeellä.\n\nParty Buddy pyrkii tekemään tästä tilanteesta mahdollisimman yksinkertaisen.',
          solution:
            'Ilmoita olevasi liikkeellä → löydä muita → lähetä kutsu → toinen käyttäjä hyväksyy → keskustelu ja tapaaminen\n\nKäyttäjä luo väliaikaisen profiilin ja voi ilmoittaa olevansa liikkeellä. Palvelussa voidaan löytää muita käyttäjiä ja lähettää kutsu yhteyden muodostamiseksi. Keskustelu avautuu vasta, kun toinen käyttäjä on hyväksynyt kontaktin.',
          audience: [
            'ihmisille, jotka etsivät seuraa illanviettoon',
            'tapahtumiin lähteville',
            'uudessa kaupungissa oleville käyttäjille',
            'ihmisille, jotka haluavat löytää uusia tuttavuuksia kevyesti ja nopeasti',
          ],
          technical:
             'Party Buddy on Flutterilla toteutettu mobiilisovellus, jonka backend perustuu Supabaseen. Palvelussa hyödynnetään relaatiotietokantaa, reaaliaikaisia toimintoja ja käyttöoikeuksien hallintaa.\n\nArkkitehtuuri on suunniteltu väliaikaiselle käyttäjädatalle. Käyttäjätietojen elinkaarta hallitaan automaattisilla poistoprosesseilla, ja yksityisviestintä toteutetaan päästä päähän salattuna.',
          currentState:
            'Party Buddyn keskeinen toiminnallisuus on rakennettu, ja projekti valmistautuu suljettuun käyttäjätestaukseen ennen Google Play -julkaisua. Testauksessa keskitytään käytettävyyteen, toimintavarmuuteen, tietojen automaattiseen poistumiseen, yksityisen viestinnän toimintaan ja todellisessa käytössä havaittaviin ongelmiin.',
          nextStep:
            'Seuraava vaihe on suljettu testaus todellisilla käyttäjillä. Testauksen perusteella korjataan havaitut ongelmat, viimeistellään käytettävyyttä ja valmistellaan sovellusta Google Play -julkaisua varten.',
          privacy: {
            heading: 'Yksityisyys suunnittelun lähtökohtana',
            intro: [
              'Party Buddy on suunniteltu hetkelliseen käyttöön eikä pysyväksi sosiaalisen median profiiliksi. Käyttäjältä ei pyydetä sähköpostiosoitetta, salasanaa tai muuta perinteistä kirjautumistunnusta. Palvelun toimintamalli ei perustu pitkäikäisten kirjautumistietojen tai käyttäjäprofiilien keräämiseen.',
              'Party Buddyyn tallennetut käyttäjätiedot poistetaan automaattisesti 24 tunnin kuluttua käyttöistunnon alkamisesta, ellei käyttäjä poista tietoja jo sitä ennen. Käyttäjä voi siis poistaa omat tietonsa myös itse ennen automaattisen säilytysajan päättymistä.',
              'Yksityisviestintä toteutetaan päästä päähän salattuna. Tavoitteena on, että viestien sisältö pysyy keskustelun osapuolten hallinnassa.',
            ],
            deletionHeading: 'Miksi vain 24 tuntia?',
            deletionBody: [
              'Party Buddyn käyttötarkoitus on hetkellinen. Tarkoitus ei ole rakentaa pysyvää käyttäjähistoriaa, vaan auttaa ihmisiä löytämään seuraa juuri silloin, kun he ovat liikkeellä. Kun käyttötarve päättyy, myös palveluun tallennetun tiedon tarve päättyy.',
              'Lyhyt säilytysaika vähentää palveluun kertyvän henkilötiedon määrää ja tukee Party Buddyn ajatusta kevyestä, tilanteeseen sidotusta sosiaalisesta palvelusta.',
            ],
            nonTraditionalHeading: 'Party Buddy ei ole perinteinen somepalvelu',
            nonTraditionalBody: [
              'Party Buddy eroaa perinteisestä sosiaalisesta mediasta siinä, ettei sen tavoitteena ole kerätä käyttäjähistoriaa, kasvattaa seuraajaverkostoa tai säilyttää käyttäjän toimintaa vuosien ajan.',
              'Palvelun arvo syntyy hetkestä: kuka on liikkeellä nyt, kenen kanssa voisi muodostaa kontaktin ja haluavatko molemmat osapuolet keskustella.',
            ],
          },
          callout: {
            heading: 'Haemme Party Buddylle testaajia',
            body: [
              'Party Buddy lähestyy Google Play -julkaisun testausvaihetta. Haemme käyttäjiä kokeilemaan sovellusta aidossa käyttötilanteessa ja antamaan palautetta käytettävyydestä, toiminnasta ja mahdollisista ongelmista. Testauksen tavoitteena on viimeistellä sovellus ennen laajempaa julkaisua.',
              'Testaajana toimiminen ei edellytä teknistä osaamista. Tärkeintä on käyttää sovellusta normaalisti ja kertoa, mikä toimii, mikä tuntuu epäselvältä ja mitä pitäisi parantaa.',
              'Testauksessa arvioidaan myös tietojen automaattista poistumista, yksityisyysmallia ja viestinnän toimivuutta käytännössä.',
            ],
            cta: {
              heading: 'Hae testaajaksi',
              label: 'Hae testaajaksi',
              href: contactPath('fi'),
            },
            contactText: 'marko@Faktum-AI.com',
          },
        },
      },
      en: {
        title: 'Party Buddy',
        description: 'Mobile application for finding company in the same city when going out, attending an event or meeting new people.',
        status: 'Closed testing / release preparation',
        detail: {
          lead:
            'Party Buddy is a mobile application for people who want to find company in the same city when they are going out, attending an event or simply looking to meet new people.',
          whatItIs:
            'Party Buddy is built around a simple question: who else is going out right now?\n\nThe goal is not to create another general-purpose social network. Party Buddy focuses on short-term encounters: finding other people in the same city, establishing mutual contact and arranging to meet.',
          problem:
            'Most social media services are built around persistent profiles, follower networks and continuous content publishing. They do not solve a simple situation particularly well: someone wants to go out today but does not know who else is available.\n\nParty Buddy is designed to make that situation as simple as possible.',
          solution:
            'Say you\'re going out → find others → send an invitation → invitation accepted → chat and meet\n\nThe user creates a temporary profile and can indicate that they are going out. Other users can be discovered and an invitation can be sent to establish contact. Private conversation becomes available only after the other user accepts the connection.',
          audience: [
            'people looking for company for a night out',
            'people attending events',
            'people visiting or living in a new city',
            'people who want a lightweight way to meet new acquaintances',
          ],
          technical:
            'Party Buddy is a Flutter mobile application with a Supabase backend. The service uses a relational database, real-time functionality and access-control mechanisms.\n\nThe architecture is designed around temporary user data. Automated deletion processes manage the lifecycle of user information, and private messaging is implemented with end-to-end encryption.',
          currentState:
            'The core Party Buddy functionality has been built, and the project is preparing for closed user testing before publication on Google Play. Testing will focus on usability, reliability, automatic data deletion, private messaging and issues observed in real-world use.',
          nextStep:
            'The next step is closed testing with real users. Findings from testing will be used to fix issues, refine the user experience and prepare the application for publication on Google Play.',
          privacy: {
            heading: 'Privacy by design',
            intro: [
              'Party Buddy is designed for temporary use rather than permanent social-media profiles. Users are not asked to provide an email address, password or other conventional login credential. The service model is not based on collecting long-lived login information or permanent user profiles.',
              'User data stored by Party Buddy is automatically deleted 24 hours after the session begins unless the user deletes the data earlier. Users can therefore remove their own data before the automatic retention period ends.',
              'Private messaging is implemented with end-to-end encryption. The goal is to keep the contents of private messages under the control of the participants in the conversation.',
            ],
            deletionHeading: 'Why only 24 hours?',
            deletionBody: [
              'Party Buddy is designed for temporary situations. The purpose is not to build a permanent user history, but to help people find company when they are going out. When the immediate use case ends, the need to retain the associated service data also ends.',
              'The short retention period reduces the amount of personal data accumulated by the service and supports Party Buddy\'s model as a lightweight, situational social service.',
            ],
            nonTraditionalHeading: 'Party Buddy is not a traditional social network',
            nonTraditionalBody: [
              'Party Buddy differs from traditional social media because it is not intended to build long-term user histories, follower networks or permanent records of user activity.',
              'Its value comes from the immediate situation: who is available now, who might want to connect and whether both people want to start a conversation.',
            ],
          },
          callout: {
            heading: 'We are looking for Party Buddy testers',
            body: [
              'Party Buddy is approaching the testing stage before its Google Play release. We are looking for users to try the application in realistic use and provide feedback on usability, functionality and any problems they encounter.',
              'No technical expertise is required. The most useful contribution is simply to use the application normally and report what works, what feels unclear and what should be improved.',
              'Testing will also evaluate automatic data deletion, the privacy model and private messaging in practice.',
            ],
            cta: {
              heading: 'Apply to become a tester',
              label: 'Apply to become a tester',
              href: contactPath('en'),
            },
            contactText: 'marko@Faktum-AI.com',
          },
        },
      },
    },
  },
  {
    id: 'shopify-sale-manager',
    slug: 'shopify-sale-manager',
    status: 'live',
    image: {
      src: '/images/projects/shopify-sale-manager.webp',
      background: '#fafafa',
      alt: 'Shopify Sale Manager',
      fit: 'contain',
    },
    locales: {
      fi: {
        title: 'Shopify Sale Manager',
        description: 'H&J Pirttisen verkkokaupassa yhdenkin tarjoushinnan asettaminen vaati monta klikkausta. Nyt saman tuotteen valitut koot saa tarjoukseen kerralla.',
        imageAlt: 'Shopify Sale Managerin logo',
        status: 'Tuotantokäytössä / tuotteistus',
        detail: {
          lead: 'H&J Pirttisellä tarjoushinnat päivitettiin Shopifyssa käsin, variantti kerrallaan. Jo yksi tarjous vaati monta klikkausta. Nyt kauppias voi vahvistaa usean koon tarjoushinnat kerralla.',
          serviceLink: { label: 'Kokeile esimerkkiä', href: '#esimerkki' },
          whatItIs: 'Saman neuleen jokainen koko on Shopifyssa oma tuotevaihtoehtonsa eli variantti. Miten kauppias laittaa koot M ja L tarjoukseen ja jättää S-koon normaalihintaiseksi?',
          productionReference: {
            sourceName: 'H&J Pirttinen',
            sourceUrl: 'https://pirttinen.fi/',
            linkLabel: 'Tutustu H&J Pirttisen verkkokauppaan',
            heading: 'Tarjoushinnat ennen ja nyt',
            before: [
              'Kauppias avasi neuleen tuotetiedot Shopifyssa ja valitsi M-koon.',
              'Hän syötti M-koon tarjoushinnan käsin ja tallensi muutoksen.',
              'L-kokoa varten hän kävi samat vaiheet läpi uudelleen, vaikka tarjoushinta oli sama.',
            ],
            now: [
              'Kauppias avaa tuotteen Shopifyssa ja valitsee toiminnon ”Aseta prosenttialennus”.',
              'Hän antaa alennusprosentin kerran, valitsee koot M ja L ja tarkistaa lasketut hinnat.',
              'Hän vahvistaa molempien kokojen tarjoushinnat kerralla. S-koon hinta pysyy ennallaan.',
            ],
          },
          solutionTitle: 'Mitä kauppiaan tehtäväksi jää?',
          solution: 'Kauppias päättää, mitkä koot tulevat tarjoukseen, kuinka suuri alennus on ja milloin se poistetaan. Hän näkee uudet hinnat ennen vahvistusta. Jos vain M-koon tarjous päättyy, hän voi palauttaa sen hinnan ja jättää L-koon tarjoukseen.',
          audience: [
            'Kauppiaalle, joka haluaa alentaa vain tietyn koon tai värin hintaa.',
            'Verkkokaupalle, jossa saman tuotteen useita vaihtoehtoja myydään samalla alennusprosentilla.',
          ],
          technicalTitle: 'Miten alkuperäiset hinnat säilyvät?',
          technical: 'FaktumAI toteutti työkalun suoraan Shopifyn hallintaan. Sovellus tallentaa kunkin valitun variantin myyntihinnan ja vertailuhinnan ennen muutosta. Se kirjoittaa tarjoushinnan Shopifyn myyntihinnaksi ja aiemman myyntihinnan vertailuhinnaksi.\n\nJos joku muuttaa hintaa kesken kampanjan, sovellus pysäyttää palautuksen tarkistusta varten. Näin uusi hinta ei vahingossa korvaudu vanhalla.',
          cta: {
            heading: 'Mitä työvaihetta toistat verkkokaupassasi?',
            text: 'Kerro, mitä tietoja muutat käsin ja missä vaiheessa työ alkaa toistua. Selvitetään yhdessä, mitä voisimme automatisoida.',
            label: 'Kerro omasta työvaiheestasi',
            href: contactPath('fi'),
          },
        },
      },
      en: {
        title: 'Shopify Sale Manager',
        description: 'Setting just one sale price used to take several clicks at H&J Pirttinen. The store can now discount selected sizes of a product together.',
        imageAlt: 'Shopify Sale Manager logo',
        status: 'In production / productisation',
        detail: {
          lead: 'H&J Pirttinen used to update sale prices manually in Shopify, one variant at a time. Even a single price change took several clicks. Now the merchant can confirm sale prices for several sizes at once.',
          serviceLink: { label: 'Try the example', href: '#example' },
          whatItIs: 'Shopify treats each size of a jumper as a separate product variant. How does the merchant put sizes M and L on sale while keeping size S at full price?',
          productionReference: {
            sourceName: 'H&J Pirttinen',
            sourceUrl: 'https://pirttinen.fi/',
            linkLabel: 'Visit H&J Pirttinen’s online store',
            heading: 'Updating sale prices before and now',
            before: [
              'The merchant opened the jumper’s product page in Shopify and selected size M.',
              'They entered the sale price for size M by hand and saved the change.',
              'They repeated the same steps for size L, even though the sale price was identical.',
            ],
            now: [
              'The merchant opens the product in Shopify and chooses “Set percentage sale”.',
              'They enter the percentage once, select sizes M and L and review the calculated prices.',
              'They confirm the sale prices for both sizes at once. Size S stays at full price.',
            ],
          },
          solutionTitle: 'What does the merchant still control?',
          solution: 'The merchant decides which sizes to discount, by how much and when to end the sale. They review the new prices before confirming. If the sale ends for size M only, they can restore its price and keep size L on sale.',
          audience: [
            'Merchants who want to discount just one size or colour.',
            'Online stores that apply the same percentage discount to several variants of one product.',
          ],
          technicalTitle: 'How does the app preserve the original prices?',
          technical: 'FaktumAI built the tool into Shopify Admin. Before changing anything, the app saves the selling price and compare-at price for each selected variant. It then sets the sale price as the selling price and the previous selling price as the compare-at price.\n\nIf someone changes a price during the sale, the app pauses the restoration for review so that it does not overwrite the new price.',
          cta: {
            heading: 'Which task do you repeat in your online store?',
            text: 'Tell us what you update by hand and where the work starts to repeat. We can look at what to automate together.',
            label: 'Tell us about your workflow',
            href: contactPath('en'),
          },
        },
      },
    },
  },
  {
    id: 'rikoslaki-sota',
    slug: 'rikoslaki-sota',
    status: 'research',
    image: {
      src: '/images/projects/rikoslaki-sota.webp',
      alt: 'Rikoslaki SOTA – Finnish criminal code search and legal document interface',
      fit: 'contain',
    },
    locales: {
      fi: {
        title: 'Rikoslaki SOTA',
        description: 'Lähdepohjainen suomalaisen rikoslain haku- ja analyysijärjestelmä.',
        status: 'Tutkimus ja tuotekehitys',
        detail: {
          lead:
            'Rikoslaki SOTA on lähdepohjainen suomalaisen lainsäädännön haku-, selaus- ja analyysijärjestelmä, jonka ensimmäinen rajattu kohde on Suomen rikoslaki.',
          whatItIs:
            'Projektin tavoitteena on rakentaa Finlex-aineistosta oma rakenteinen ja historiallinen lakitietokanta, jota voidaan hakea deterministisesti ja jonka tulokset voidaan yhdistää takaisin alkuperäisiin oikeudellisiin lähteisiin.\n\nRikoslaki toimii projektin ensimmäisenä rajattuna kokonaisuutena. Pidemmän aikavälin tavoitteena on koko Suomen lainsäädännön historiallinen hakukone ja lakidatan peili.',
          problem:
            'Generatiivinen kielimalli ei ole itsessään luotettava oikeudellinen tietokanta. Oikeudellisessa käytössä pitää tietää, mihin lakiin, lainkohtaan ja ajankohtaan vastaus perustuu. Lisäksi lain sisältö muuttuu ajan myötä.\n\nRikoslaki SOTA pyrkii erottamaan toisistaan lähteen, haun ja AI:n tekemän tulkinnan. Lain sisältö muodostaa järjestelmän ensisijaisen tietokerroksen. AI voi toimia sen päällä, mutta se ei korvaa alkuperäistä oikeuslähdettä.',
          solution:
            'Finlex-aineisto → aineiston tuonti ja normalisointi → historiallinen lakipeili → haku → lähdeviitteet → AI-avusteinen tulkinta\n\nFinlexistä saatava lainsäädäntöaineisto tuodaan omaan rakenteiseen tietokantaan. Aineiston versio- ja voimassaolotietoja käsitellään niin, että hakutulos voidaan yhdistää oikeaan lainkohtaan ja oikeaan ajalliseen tilanteeseen. Hakukerroksen päälle voidaan rakentaa AI-avusteisia toimintoja, jotka käyttävät järjestelmän omia lähteitä.',
          audience: [
            'oikeudelliset ammattilaiset ja lakimiehet',
            'lainsäädäntöä tutkivat tutkijat ja oppilaitokset',
            'julkaisijat ja viranomaiset, jotka tarvitsevat tarkkoja lähteitä',
            'kehittäjät, jotka rakentavat oikeudellisia sovelluksia',
          ],
          technical:
            'Projektin arkkitehtuurissa painotetaan determinististä hakua, ajallista oikeellisuutta ja lähdeviitteiden tarkistettavuutta. PostgreSQL toimii rakenteisen lakidatan perustana, ja hakukerrosta rakennetaan ensisijaisesti lähdepohjaiseksi.\n\nLeksikaalista hakua ja tulosten yhdistelyä voidaan täydentää semanttisilla hakumenetelmillä. AI-pohjaiset menetelmät toimivat täydentävinä kerroksina, mutta niiden ei anneta korvata alkuperäistä oikeuslähdettä.',
          currentState:
            'Rikoslaki SOTA on tutkimus- ja tuotekehitysvaiheessa. Rikoslain selain-, aineiston tuonti- ja retrieval-arkkitehtuuria on jo rakennettu ja testattu, mutta järjestelmää ei markkinoida valmiina oikeudellisena neuvontapalveluna.',
          nextStep:
            'Seuraava vaihe on Finlex-aineiston peilin laajentaminen, aineiston tuontiprosessin ja ajallisen versionhallinnan vahvistaminen sekä hakukerroksen laadun edelleen mittaaminen. Samalla rakennetta kehitetään niin, että rikoslain rinnalle voidaan myöhemmin tuoda muita Suomen lainsäädännön kokonaisuuksia.',
          vision: {
            heading: 'Rikoslaista koko Suomen lainsäädäntöön',
            body: [
              'Rikoslaki on projektin ensimmäinen rajattu kokonaisuus. Pitkän aikavälin tavoitteena on rakentaa Finlex-datasta koko Suomen lain historiallinen hakukone: järjestelmä, josta voidaan hakea sekä nykyistä että aikaisempina ajankohtina voimassa ollutta lainsäädäntöä.',
              'Tämän tietokannan päälle voidaan myöhemmin rakentaa lähdepohjainen lakimiesbotti ja rajapinta, jonka kautta lakidata ja hakutoimet voidaan tarjota myös muille sovelluksille.',
            ],
          },
          commercialization: {
            heading: 'Kaupallistamismahdollisuudet',
            body: 'Projektissa tutkitaan mahdollisuutta tuotteistaa tietokerroksen päälle myös API-palvelu. Tämä on tulevaisuuden kaupallistamissuunta, ei tällä hetkellä julkaistu palvelu.',
            items: [
              'lähdepohjainen lakimiesbotti',
              'lainsäädännön historiallinen hakupalvelu',
              'lakidatan haku-API',
              'integraatiot muihin oikeudellisiin palveluihin',
            ],
          },
          disclaimer:
            'Rikoslaki SOTA on kehitysprojekti eikä tällä hetkellä tarjoa oikeudellista neuvontaa. Oikeudellisissa asioissa alkuperäinen lainsäädäntö ja muut viralliset oikeuslähteet ovat ensisijaisia.',
          cta: {
            heading: 'Kiinnostuitko lakidatan, API:n tai AI-avusteisen oikeudellisen haun kehityksestä?',
            label: 'Ota yhteyttä',
            href: contactPath('fi'),
          },
        },
      },
      en: {
        title: 'Rikoslaki SOTA',
        description: 'Source-grounded search, browsing and analysis system for Finnish legislation.',
        status: 'Research and development',
        detail: {
          lead:
            'Rikoslaki SOTA is a source-grounded search, browsing and analysis system for Finnish legislation. Its first limited dataset is the Finnish Criminal Code.',
          whatItIs:
            'The project aims to build a structured and historical legal-data layer from Finlex material that can be searched deterministically and whose results can be traced back to the original legal sources.\n\nThe Criminal Code is the project\'s first limited dataset. The long-term goal is a historical search engine and local data mirror covering Finnish legislation more broadly.',
          problem:
            'A generative language model is not, by itself, a reliable legal database. In legal use, it must be possible to determine which law, provision and point in time an answer is based on. Legislation also changes over time.\n\nRikoslaki SOTA is designed to separate the source material, retrieval process and AI-generated interpretation. The legislation itself forms the system\'s primary information layer. AI can operate on top of that layer, but it does not replace the original legal source.',
          solution:
            'Finlex material → ingestion and normalisation → historical legal-data mirror → search → source references → AI-assisted interpretation\n\nLegislative material obtained from Finlex is ingested into a structured database. Version and validity information is handled so that search results can be associated with the correct legal provision and the correct point in time. AI-assisted functions can then be built on top of this retrieval layer using the system\'s own source material.',
          audience: [
            'legal professionals and lawyers',
            'researchers and educational institutions working with legislation',
            'publishers and public authorities requiring precise source references',
            'developers building legal applications',
          ],
          technical:
            'The architecture emphasises deterministic retrieval, temporal correctness and verifiable source references. PostgreSQL forms the foundation of the structured legal-data layer, and the retrieval system is designed to remain source-grounded.\n\nLexical retrieval and result fusion may later be complemented by semantic search methods. AI-based methods operate as additional layers, but they are not allowed to replace the original legal source.',
          currentState:
            'Rikoslaki SOTA is in research and development. The Criminal Code browser, ingestion pipeline and retrieval architecture have already been developed and tested, but the system is not marketed as a finished legal advisory service.',
          nextStep:
            'The next step is to expand the Finlex data mirror, strengthen the ingestion process and temporal version management, and continue measuring retrieval quality. The architecture is also being developed so that additional areas of Finnish legislation can later be added alongside the Criminal Code.',
          vision: {
            heading: 'From the Criminal Code to Finnish legislation',
            body: [
              'The Criminal Code is the project\'s first limited legal corpus. The long-term objective is to build a historical search engine for Finnish legislation using Finlex data, allowing users to search both current legislation and legislation that was in force at earlier points in time.',
              'This data layer could later support a source-grounded legal assistant and an API through which legal data and retrieval functions could be made available to other applications.',
            ],
          },
          commercialization: {
            heading: 'Commercialisation possibilities',
            body: 'The project is investigating the possibility of productising an API service on top of the legal-data layer. This is a potential future commercial direction, not a currently released service.',
            items: [
              'source-grounded legal assistant',
              'historical legislation search service',
              'legal-data search API',
              'integrations with other legal services',
            ],
          },
          disclaimer:
            'Rikoslaki SOTA is a development project and does not currently provide legal advice. In legal matters, original legislation and other official legal sources remain authoritative.',
          cta: {
            heading: 'Interested in legal data, APIs or AI-assisted legal retrieval?',
            label: 'Contact us',
            href: contactPath('en'),
          },
        },
      },
    },
  },
  {
    id: 'sm-liiga-guru',
    slug: 'sm-liiga-guru',
    status: 'research',
    image: {
      src: '/images/projects/sm-liiga-guru.webp',
      alt: 'SM-LIIGA-GURU – data-driven prediction and analysis system for Finnish Liiga ice hockey games',
      fit: 'contain',
    },
    locales: {
      fi: {
        title: 'SM-LIIGA-GURU',
        description: 'SM-liigan otteluiden dataan perustuva ennuste- ja analyysijärjestelmä.',
        status: 'Tutkimus ja tuotekehitys',
        detail: {
          lead:
            'SM-LIIGA-GURU on dataan perustuva Liiga-otteluiden ennuste- ja analyysijärjestelmä, jonka tavoitteena on rakentaa otteluennusteet oman historiallisen ja ajantasaisen datakerroksen päälle.',
          whatItIs:
            'Projektin perusajatus on yksinkertainen: ottelun lopputulosta ei kysytä yleiskäyttöiseltä kielimallilta, vaan ennuste rakennetaan järjestelmällisesti kerätystä Liiga-datasta ja mitattavista muuttujista.\n\nTavoitteena on muodostaa oma tietokanta, feature-engineering-kerros, ennustemallit ja järjestelmä, jolla ennusteita voidaan myös arvioida jälkikäteen.',
          problem:
            'Yleiskäyttöinen AI voi kirjoittaa vakuuttavan analyysin ottelusta, mutta se ei itsessään takaa, että ennuste perustuu oikeaan, kyseisenä ajankohtana saatavilla olleeseen dataan tai että ennusteen laatua voidaan mitata objektiivisesti.\n\nSM-LIIGA-GURUn tavoitteena on rakentaa ennusteprosessi, jossa käytetty data, mallin käyttämät muuttujat ja ennusteen syntyhetki voidaan jäljittää.',
          solution:
            'Raakadata → normalisointi → PostgreSQL → feature-engineering → ennustemallit → ennusteen tallennus → ottelun tulos → jälkiarviointi\n\nJärjestelmässä pyritään yhdistämään historiallista ja mahdollisimman ajantasaista Liiga-dataa yhteen relaatiotietokantaan. Ennusteissa käytetään vain tietoa, joka oli oikeasti saatavilla ennen ennustettavan ottelun alkua.',
          audience: [
            'Liiga-analyysistä kiinnostuneille käyttäjille',
            'data- ja mallipohjaisesta urheiluanalyysistä kiinnostuneille',
            'kehittäjille ja tutkijoille, jotka rakentavat urheiludataan perustuvia analyysijärjestelmiä',
            'käyttäjille, jotka haluavat ymmärtää, mihin otteluennuste perustuu',
          ],
          technical:
            'SM-LIIGA-GURUn tietokerroksen perustana toimii PostgreSQL-relaatiotietokanta, johon Liiga-data normalisoidaan ja tallennetaan. Järjestelmässä rakennetaan ottelua edeltävästä tiedosta johdettuja ominaisuuksia, joiden avulla ennustemallit muodostavat ottelukohtaisia arvioita.\n\nYksi projektin tärkeimmistä periaatteista on ajallinen oikeellisuus: historiallista mallia ei saa kouluttaa tai testata tiedolla, joka tuli saataville vasta ennustettavan ottelun jälkeen. Mallien arviointi tehdään siksi kronologisesti.',
          currentState:
            'SM-LIIGA-GURU on tutkimus- ja tuotekehitysvaiheessa. Työ keskittyy ensin dataperustan, tietomallin, feature-engineeringin ja validointimenetelmän rakentamiseen sekä lähteiden kartoittamiseen.\n\nProjektista ei julkaista ennustetarkkuus- tai voittoväitteitä ennen kuin ne voidaan osoittaa kontrolloidulla historiallisella testauksella ja myöhemmin aidosti eteenpäin kulkevalla ennusteseurannalla.',
          nextStep:
             'Seuraava vaihe on datankeräimen ja relaatiotietokannan laajentaminen, ajallisesti oikeiden ominaisuuksien rakentaminen sekä ensimmäisten baseline-mallien määrittäminen. Vasta tämän jälkeen arvioidaan, kuinka paljon kehittyneemmät mallit ja AI-avusteinen konteksti parantavat ennustetta.',
          cta: {
            heading: 'Seuraa SM-LIIGA-GURUn kehitystä',
            text: 'Projekti on vielä tutkimusvaiheessa. Tuloksia julkaistaan vasta, kun järjestelmää voidaan arvioida mitattavasti ja toistettavasti.',
            label: 'Ota yhteyttä',
            href: contactPath('fi'),
          },
          data: [
            'otteluhistoria',
            'joukkueiden suorituskyky',
            'pelaajadata',
            'maalivahtidata',
            'ottelutapahtumat',
            'kokoonpanot ja muut ennen ottelua saatavilla olevat tiedot',
          ],
          dataPrinciple:
            'Järjestelmässä pyritään yhdistämään historiallista ja mahdollisimman ajantasaista Liiga-dataa yhteen relaatiotietokantaan. Ennusteiden pitää käyttää vain sellaista tietoa, joka oli oikeasti saatavilla ennen ennustettavan ottelun alkua.',
          aiRole:
            'Kielimalleja voidaan myöhemmin käyttää esimerkiksi uutisten, kokoonpanomuutosten ja muun tekstimuotoisen kontekstin tulkintaan sekä ennusteen selittämiseen. LLM ei kuitenkaan ole järjestelmän päädatalähde eikä numeerisen otteluennusteen korvike.',
          disclaimer:
            'SM-LIIGA-GURU on tutkimus- ja tuotekehitysvaiheessa. Projektin tuloksia julkaistaan vasta, kun järjestelmää voidaan arvioida mitattavasti ja toistettavasti.',
        },
      },
      en: {
        title: 'SM-LIIGA-GURU',
        description: 'Data-driven prediction and analysis system for Finnish Liiga ice hockey.',
        status: 'Research and development',
        detail: {
          lead:
            'SM-LIIGA-GURU is a data-driven prediction and analysis system for Finnish Liiga ice hockey. Its goal is to build match predictions on top of its own historical and current data layer.',
          whatItIs:
            'The project\'s core idea is simple: instead of asking a general-purpose language model who will win a match, the prediction is built systematically from collected Liiga data and measurable variables.\n\nThe goal is to create a dedicated database, feature-engineering layer, prediction models and an evaluation system that allows each prediction to be assessed retrospectively.',
          problem:
            'A general-purpose AI can produce a convincing match analysis, but that does not guarantee that the prediction is based on correct information that was actually available before the match, or that its predictive quality can be measured objectively.\n\nSM-LIIGA-GURU is designed around a prediction process in which the source data, model features and prediction timestamp can be traced.',
          solution:
            'Raw data → normalisation → PostgreSQL → feature engineering → prediction models → prediction snapshot → match result → retrospective evaluation\n\nThe system is intended to combine historical and up-to-date Liiga data in a relational database. A prediction may use only information that was available before the start of the match being predicted.',
          audience: [
            'users interested in Liiga analysis',
            'people interested in data-driven and model-based sports analysis',
            'developers and researchers building sports-data analysis systems',
            'users who want to understand what a match prediction is based on',
          ],
          technical:
            'The SM-LIIGA-GURU data layer is based on a PostgreSQL relational database into which Liiga data is normalised and stored. The system builds pre-match features from available information, which are then used by prediction models to produce match-specific assessments.\n\nOne of the project\'s most important principles is temporal correctness: a historical model must not be trained or tested using information that became available only after the match being predicted. Model evaluation is therefore performed chronologically.',
          currentState:
            'SM-LIIGA-GURU is in research and development. Current work focuses first on the data foundation, data sources, data model, feature engineering and validation methodology.\n\nNo claims about prediction accuracy or winning performance will be published until they can be demonstrated through controlled historical testing and later through genuinely forward-looking prediction tracking.',
          nextStep:
            'The next step is to expand data collection and the relational database, build temporally correct features and define the first baseline models. Only after that will more advanced models and AI-assisted contextual information be evaluated for their contribution to predictive performance.',
          data: [
            'match history',
            'team performance',
            'player data',
            'goaltender data',
            'match events',
            'line-ups and other information available before the match',
          ],
          dataPrinciple:
            'The system is intended to combine historical and up-to-date Liiga data in one relational database. Predictions must use only information that was genuinely available before the start of the match being predicted.',
          aiRole:
            'Language models may later be used to interpret news, line-up changes and other text-based context, and to help explain predictions. An LLM is not, however, the system\'s primary data source or a replacement for the numerical prediction model.',
          callout: {
            heading: 'SM-LIIGA-GURU is in research and development',
            body: [
              'Results will be published only when the system can be evaluated in a measurable and reproducible manner.',
            ],
          },
          cta: {
            heading: 'Follow the development of SM-LIIGA-GURU',
            text: 'The project is still in the research phase. Results will be published only when the system can be evaluated in a measurable and reproducible manner.',
          },
        },
      },
    },
  },
];

export function getProjects(): Project[] {
  return projects;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function projectPath(locale: Locale, slug: string): string {
  return `${categoryPath(locale, 'projects')}${slug}/`;
}

export function projectLocale(p: Project, locale: Locale): ProjectLocale {
  return p.locales[locale];
}

import * as data from "../data.js";

const fi = {
  nav: {
    "#header": "Etusivu",
    "#about": "Minusta",
    "#projects": "Projektit",
    "#publications": "Julkaisut",
    "#contact": "Yhteystiedot",
    "https://ai-info-news-articles-latest.onrender.com/": "AI Info",
  },

  // Same order as data.skills. Technology names stay in English on purpose.
  skills: [
    { label: "Ohjelmointikielet" },
    {
      label: "Kehykset",
      text: "React, Redux, Node, FastAPI, Flask, Express, .Net, WebSockets, Pandas, Numpy, Scikit-learn, Matplotlib, Seaborn, PyPl, OpenCV, Pathlib ja monia muita",
    },
    {
      label: "Datatiede",
      text: "Data Analysis, AI, Machine Learning, Deep Learning, CNN, R-CNN, LLMs sekä monia muita kirjastoja ja työkaluja",
    },
    { label: "Ketterät menetelmät ja yhteistyötyökalut" },
    { label: "Tietokantasuunnittelu ja datan integrointityökalut" },
    {
      label: "Tutkimus ja analyysi",
      text: "Soveltava tekoälytutkimus: Google Scholar, PubMed, Zotero, LaTeX",
    },
    {
      label: "Tuntemus ja ymmärrys",
      text: "Internet of Things, tietoturva, tietoverkot, C#, Java, PHP, testaus, pilvipalvelut (Azure/GCP), DevOps, Linux, Power BI, dokumentointi",
    },
  ],

  // Same order as data.experience.
  experience: [
    {
      period: "02/2024 - nykyinen",
      text: "Johtava tekoäly- ja ohjelmistoinsinööri — Turun yliopisto (edistynyt konenäköjärjestelmä)",
    },
    {
      period: "05/2023 - 08/2023",
      text: "T&K-kesäprojektin kehittäjä — Vaisala",
    },
    {
      period: "01/2022 - 04/2023",
      text: "Freelance full-stack-kehittäjä — asiakaskonsultointi",
    },
    {
      period: "01/2023 - 04/2023",
      text: "T&K-kesäprojektin kehittäjä — Oulun ammattikorkeakoulu",
    },
    {
      period: "10/2020 - 01/2021",
      text: "Projektiharjoittelija — Technological University Dublin",
    },
    {
      period: "11/2019 - 04/2020",
      text: "Ohjelmistokehittäjäharjoittelija — PiiMega Oy",
    },
  ],

  // Same order as data.education. The thesis title is an official title and
  // stays in English.
  education: [
    {
      period: "Turun yliopisto (2023 - 2025)",
      text: 'Maisterin tutkinto, tietotekniikka (IT Engineering) — edistynyt ohjelmistotekniikka ja datatiede. Opinnäytetyö (arvosana 5/5): "Comparing the Accuracy and Efficiency of Existing AI Based Food Detection Tools" — AIoT-pohjaisen automatisoidun alustan kehittäminen.',
    },
    {
      period: "Oulun ammattikorkeakoulu (2018 - 2022)",
      text: "Kandidaatin tutkinto, tietotekniikka (IT Engineering) — ohjelmistokehitysteknologiat sekä datatiede, tietoturva ja IoT",
    },
  ],

  // Keyed by project id. Only the fields that differ.
  projects: {
    "calorie-tracking": {
      title: "AIoT-pohjainen konenäköjärjestelmä kalorien seurantaan",
      text: "Tämä on uusin edistynyt AIoT-järjestelmäni, jota kehitetään parhaillaan Turun yliopistossa. Tutkin ja kehitin konenäköön perustuvan ruoantunnistusjärjestelmän, joka analysoi ruokaa ja korjaa tunnistustuloksia. Toteutettu tekoäly- ja koneoppimisalgoritmeilla, Reactilla, Pythonilla, edistyneillä kuvankäsittelykirjastoilla ja antureilla. Kolme uutta julkaisua, ja tuote on testattu sairaala- ja ravintolaympäristöissä. Ratkaisi keskeisiä haasteita ja paransi tarkkuutta.",
      caseStudy: {
        role: "Johtava tekoäly- ja ohjelmistoinsinööri: tutkimus, toteutus, validointi ja järjestelmäintegraatio.",
        challenge: "Tekoälyn ruoantunnistustulokset vaativat luotettavan validoinnin ja korjauksen tosielämän sairaala- ja ravintolatyönkuluissa.",
        approach: "Yhdistin konenäön, kontekstuaalisen vertailudatan, anturitiedon ja React/Python-alustan tunnistukseen, tarkistukseen ja tulosten korjaukseen.",
        result: "Paransi ruoantunnistusta ja painonestimointia, johti kolmeen julkaisuun ja varmisti alustan toimivuuden todellisissa ympäristöissä.",
        technologies: "React, Python, konenäkö, tekoäly ja koneoppiminen, kuvankäsittely, anturit, FastAPI ja AIoT.",
      },
      action: { label: "Projektin linkki" },
    },
    "mental-health": {
      title: "Sovelletun tekoälyn mielenterveyshoitojärjestelmä",
      text: "Käynnissä oleva, monipuolinen tekoäly- ja koneoppimisavusteinen mielenterveyshoidon projekti: alusta, jolla potilaat voivat keskustella koulutettujen tekoälymallien ja tarvittaessa ihmisasiantuntijoiden kanssa oireidensa ja tarpeidensa pohjalta. Kokonainen älykäs järjestelmä vastuullisella tekoälyllä. Tuote on patentoitava, joten kaikkea tietoa ei voi jakaa. Toteutettu Reactilla, FastAPI:lla sekä deep learning- ja NLP-pohjaisilla algoritmeilla, ja mukana on integroituja antureita äänelle, sykkeelle ja muulle datalle.",
      caseStudy: {
        role: "Full-stack- ja soveltavan tekoälyn insinööri järjestelmäsuunnittelussa, tekoälytyönkuluissa, anturi-integraatiossa ja vastuullisen tekoälyn huomioinnissa.",
        challenge: "Mielenterveyden tuen tulee olla helposti saavutettavaa, turvallista, kontekstia ymmärtävää ja soveltua asiantuntijoiden ohjaukseen.",
        approach: "Suunnittelin agenttipohjaisen työnkulun, jossa yhdistyvät koulutetut tekoälymallit, potilaskohtaiseen kontekstiin perustuva tieto, ihmisen eskalointi ja multimodaaliset anturitiedot.",
        result: "Loimme kehitettävän prototyypin vastuulliseen mielenterveyden tueen; yksityiskohtaiset toteutuskysymykset on suojattu patentointiharkintojen vuoksi.",
        technologies: "React, FastAPI, Python, deep learning, NLP, LLM-mallit, agenttitekoinen tekoäly sekä ääni- ja sykeanturit.",
      },
      action: {
        label: "Lisätietoa",
        alertText:
          "VALITETTAVASTI — tämä on meneillään oleva tutkimusprojektimme, emmekä voi paljastaa kaikkea tietoa. Järjestelmä ei välttämättä ole julkisessa käytössä, koska siitä on tulossa patentoitava tuote. Tutkimus jatkuu monipuolisten tekoälymallien, multimodaalisen datan integroinnin ja muiden lähestymistapojen parissa.",
      },
    },
    "software-engineering-agent": {
      title: "Tekoälyavusteinen ohjelmistokehitysagentti",
      text: "Tekoälypohjainen ohjelmistokehitysagentti automatisoi kehitystyönkulun tehtävien ymmärtämisestä koodipohjan tutkimiseen, toteutuksen suunnitteluun, koodin kirjoittamiseen, testien suorittamiseen, virheiden korjaamiseen, muutosten tarkistamiseen ja tietoturvatarkastuksiin. Toteutettu Claude API:lla, LangGraphilla, FastAPI:lla, Dockerilla ja GitHubilla. Agentti käyttää eristettyjä Git-haaroja, ja pull requestien yhdistäminen edellyttää ihmisen hyväksyntää.",
      caseStudy: {
        role: "Tekoälysovellusten insinööri: työnkulun suunnittelu, työkalujen orkestrointi, Git-ympäristöjen eristäminen ja hyväksyntäportit.",
        challenge: "Ohjelmistomuutosten automatisointi oli riskialtista, kun koodipohja, testivirheet, tietoturva ja käyttäjän tarkoitus saattoivat jäädä väärin tulkituiksi.",
        approach: "Rakensin työnkulun, joka erottaa tutkimuksen, suunnittelun, toteutuksen, validoimisen, tarkastuksen ja tietoturvatarkistukset eristetyillä Git-haaroilla.",
        result: "Toteutin valvotun kehitystyönkulun, jossa tekoälyn muutokset ovat tarkastettavissa ja yhdistämisen hyväksyy ihminen.",
        technologies: "Claude API, LangGraph, FastAPI, Python, Docker, Git, GitHub ja eristetyt pull request -työnkulut.",
      },
      action: { label: "Lisätietoa" },
    },
    "country-finder": {
      title: "Country Finder — tekoälyavusteinen sovellus",
      text: "Tekoälyavusteinen sovellus, jonka chatbotilta käyttäjät saavat yksityiskohtaista tietoa maista tai tarkkoja vastauksia maihin liittyviin kysymyksiin. Sovellus tarjoaa sekä tiivistelmän että yksityiskohtaiset tiedot maasta, antaa keskustella tekoälyavusteisen botin kanssa ja näyttää tiedot interaktiivisella kartalla. Toteutettu Reactilla, OpenAI:lla, Geminillä, React Hooksilla ja CSS:llä. Maatiedot haetaan Country Finder API:n avulla.",
      action: { label: "Live-linkki" },
    },
    autoanalytics: {
      title: "AutoAnalytics: automatisoitu data-analyysialusta",
      text: "Verkkoalusta analysoi dataa automaattisesti ja päivittyy, kun uutta tai muuttunutta dataa saapuu. Se käsittelee vain uudet tai muuttuneet tietueet, puhdistaa CSV-, JSON-, XML- ja Excel-tiedostoja tunnistamalla puuttuvat arvot, poikkeamat ja kaksoiskappaleet sekä tuottaa ymmärrettäviä havaintoja ja kaavioita jakaumista, trendeistä ja korrelaatioista. Toteutettu Pythonilla, FastAPI:lla, pandasilla, SQLitella, Chart.js:llä ja Dockerilla.",
      action: { label: "Live-linkki" },
    },
    "cv-maker": {
      title: "Full-stack-CV:n luontisovellus",
      text: "Full-stack-verkkosovellus ammattimaisten CV:iden nopeaan ja helppoon luomiseen. Ominaisuuksiin kuuluvat CV:n luonti, PDF-tiedostojen generointi, asiakirjojen jäsentäminen sekä ladattavat ja tulostettavat CV:t. Toteutettu FastAPI:lla, Pythonilla ja Reactilla sekä julkaistu Renderissä. Peruskäyttö ei vaadi kirjautumista; lataamista varten käyttäjän tulee rekisteröityä sähköpostiosoitteella ja salasanalla.",
      action: { label: "Live-linkki" },
    },
    ecommerce: {
      title: "Verkkokauppa",
      text: "Yksi monista freelance-asiakastöistäni: esimerkkikäyttöliittymä hybridisovellukseen. Ylläpitäjät voivat lisätä ja päivittää tuotteita, ja asiakkaat voivat selata, suodattaa ja tilata tuotteita sekä saada ne toimitettuna. Osa full-stack-asiakasprojektia, joka on toteutettu Reactilla, Reduxilla, maksujen tunnistautumisella, edistyneellä käyttäjätunnistuksella, Nodella, MS Azurella, AWS:llä, C#:lla, Dockerilla ja Jenkinsillä. Työskentelin tuotantoprojekteissa asiakkaan tarpeiden mukaan.",
      action: { label: "Live-linkki" },
    },
    "digital-repo": {
      title: "National Digital Repository (kansallinen digitaalinen arkisto)",
      text: "Osa laajempaa T&K-projektia, toteutettu Reactilla ja Reduxilla, Python/FastAPI-taustajärjestelmällä ja tunnistautumisella. Todellinen tuote, joka kehitettiin yliopiston projektiin. Käyttöliittymä tehtiin opetuskäyttöön opiskelijoiden opinnäytetietojen hakua ja lataamista varten. Tässä esitetään vain esimerkkikäyttöliittymä.",
      action: { label: "Live-linkki" },
    },
    "learning-management-system": {
      title: "Oppimisen hallintajärjestelmä",
      text: "Full-stack-oppimisen hallintajärjestelmä opettajien, kurssien, opiskelijoiden, ilmoittautumisten, oppituntien, tietovisojen, tehtävien, läsnäolon ja opiskelijoiden edistymisen hallintaan. Teknologiat ja työkalut: ASP.NET Core, C#, Entity Framework, REST-rajapinnat, PostgreSQL/SQL Server, React, TypeScript, JWT-todennus, Docker, Visual Studio Code, Git, Swagger ja Vite.",
      action: { label: "GitHub" },
    },
  },

  recommendations: {
    "tuomas-makila": {
      title: "Ohjelmistotekniikan apulaisprofessori",
      organization: "Turun yliopisto",
      text: `Ohjasin Shyam Bhetuwalin pro gradu -tutkielmaa sekä hänen tutkimus- ja kehitystyötään Business Finlandin rahoittamassa Flavoria Flex -projektissa Turun yliopistossa. Työn aikana Shyam osoitti erinomaista kykyä yhdistää soveltava tekoälytutkimus käytännön ohjelmistotekniikkaan. Hän osallistui tutkimus- ja kehitystyön kaikkiin vaiheisiin, kuten tutkimukseen, tekoälymallien arviointiin, full-stack-kehitykseen, datan käsittelyputkiin, järjestelmäintegraatioon ja testaukseen todellisissa käyttöympäristöissä.

Erityisen merkittävää oli hänen työnsä menetelmien kehittämisessä tekoälyn tuottamien ruokahavaintojen validointiin ja korjaamiseen kontekstuaalisen, standardoidun ja vertailukelpoisen datan avulla. Tämä osoitti hänen kykynsä yhdistää tutkimuksellinen ajattelu käytännön tekniseen toteutukseen. Hänen työnsä on johtanut myös kolmeen tieteelliseen julkaisuun, joista kahdessa hän oli ensimmäinen kirjoittaja.

Shyam on erittäin oma-aloitteinen, tutkimussuuntautunut ja osaava, ja hän toimii tehokkaasti monitieteisissä yhteistyöryhmissä. Hän yhdistää vahvan ohjelmistotekniikan osaamisen tekoälyn ja koneoppimisen hyvään tuntemukseen sekä kykyyn lähestyä monimutkaisia ongelmia järjestelmällisesti ja kehittää käytännön ratkaisuja.

Suosittelen Shyamia lämpimästi projektitutkijan, full-stack-kehittäjän, ohjelmistosuunnittelijan tai tekoäly- ja koneoppimisinsinöörin tehtäviin, erityisesti soveltavan tekoälyn, älykkäiden järjestelmien, ohjelmistotekniikan ja tutkimus- ja kehitystyön parissa. Olen vakuuttunut, että hänen tekninen osaamisensa, tutkimusvalmiutensa ja kykynsä työskennellä tehokkaasti eri alojen asiantuntijoiden kanssa ovat arvokkaita sekä akateemisessa tutkimuksessa että käytännön kehitystyössä.`,
    },
    "kirsi-laitinen": {
      title:
        "Biolääketieteen professori ja ravitsemus- ja ruokatutkimuskeskuksen johtaja",
      organization: "Turun yliopiston lääketieteellinen tiedekunta",
      text: `Minulla oli tilaisuus työskennellä Shyam Bhetuwalin kanssa Turun yliopiston Flavoria Flex -projektissa. Hän osallistui tekoälyratkaisujen kehittämiseen yhdistämällä koneoppimista, data-analytiikkaa ja sensoriteknologiaa. Hän osoitti vahvaa teknistä osaamista, tutkimuksellista otetta ja kykyä työskennellä tehokkaasti monitieteisissä ryhmissä. Hänen työnsä edisti myös tieteellisten julkaisujen syntymistä. Suosittelen häntä tekoälyn, ohjelmistotekniikan sekä tutkimus- ja kehitystyön tehtäviin.`,
    },
    "paavo-nevalainen": {
      title:
        "Vanhempi tutkija, data-analytiikka — algoritmit ja laskennallinen älykkyys",
      organization: "Turun yliopisto",
      text: `Suosittelen mielelläni Shyam Bhetuwalia hänen työhakemuksensa tueksi. Olen seurannut hänen työtään Flavoria Flex -projektissa, jossa hän sovelsi hahmontunnistusta ja koneoppimista haastavaan tehtävään: ruoka-annosten kalorimäärän arviointiin kuvista todellisessa laboratorioympäristössä. Hän osoitti kykynsä suunnitella, toteuttaa, arvioida ja integroida monimutkaisia tekoälyratkaisuja reaaliaikaisiin prosesseihin. Hänen työnsä yhdisti laitteistoja, ohjelmistoja, tekoäly- ja koneoppimismalleja, multimodaalisia menetelmiä sekä siirto-oppimista datan keräämisessä ja analysoinnissa.

Hän kehitti myös automatisoituja prosesseja eri kielillä esitettyjen ruokanimien yhdistämiseksi suomenkielisiin termeihin sekä ravintoarvotietojen korjaamiseksi. Lisäksi hän edisti datankeruun automatisointia ja analysoi itsenäisesti kerättyä dataa. Hänen työnsä tuloksena syntyi ensimmäisen kirjoittajan artikkeli, joka hyväksyttiin IEEE:n Global Conference on Artificial Intelligence & Internet of Things (IEEE GCAIoT) 2025 -konferenssiin.

Opetin Shyamille koneoppimista ja hahmontunnistusta, joista hän sai parhaan arvosanan (5/5). Hänellä on vahva osaaminen edistyneestä ohjelmistotekniikasta, data-analytiikasta, koneoppimisesta ja tekoälyalgoritmeista sekä konkreettista tutkimuskokemusta. Hän on erittäin motivoitunut, myönteinen, rehellinen ja tutkimussuuntautunut. Olen vakuuttunut, että hän menestyy vaativassa tutkimusympäristössä. Suosittelen häntä lämpimästi tutkijan ja tohtorikoulutettavan tehtäviin. Annan mielelläni lisätietoja tarvittaessa.`,
    },
  },

  // Keyed by publication id. Titles are official and stay in English.
  publications: {
    "energy-composition": {
      type: "Konferenssijulkaisu · marraskuu 2025",
      text: "Osoittaa, miten tekoälyennusteet ja heterogeeninen data voidaan yhdistää automaattisesti todellisiin käyttötilanteisiin. Validoitu ja testattu oikeissa ravintolaympäristöissä, ja se parantaa tekoälypohjaisen ruoantunnistuksen tarkkuutta lähes 100 %:n tarkkuudella painon arvioinnissa.",
    },
    "food-name-mapping": {
      type: "Konferenssijulkaisu · tammikuu 2026",
      text: "Ratkaisee ongelman, jossa ruokien nimet ovat monikielisiä ja epäyhtenäisiä tekoälyn tuottamissa tuloksissa. Yhdistää OpenAI Vision -tuloksen, manuaalisen sanakirjan ja sumean vastaavuuden (fuzzy matching) logiikan, mikä parantaa nimien tunnistustarkkuutta ja sitä kautta kalorien arviointia.",
    },
    "hospital-feasibility": {
      type: "Konferenssijulkaisu · tammikuu 2026",
      text: "Yhteisjulkaisu, jossa raportoidaan FlavoriaFlexin toteutettavuustutkimus oikealla sairaalaosastolla. Tutkimuksessa arvioitiin, voiko tekoälypohjainen ruoantunnistus korvata potilaiden ravintoaineiden saannin manuaalisen ja subjektiivisen seurannan.",
    },
    "nepalilainen-ai-employment": {
      type: "Artikkeli / media",
      title: "Tekoäly muuttaa työelämää: mitä ohjelmistosuunnittelija tekee Suomessa nyt?",
      text: "Tekoäly muuttaa paitsi työnteon tapoja myös työtehtäviä ja tarvittavia taitoja. Viekö tekoäly työpaikkoja vai luoko se uusia mahdollisuuksia? Tämä on Nepali Lainenissa, suomalaisessa mediassa, julkaistu tutkimusartikkelini, jossa käsittelen tekoälyn vaikutuksia työllisyyteen ja tarjoan näkemyksiä Suomessa työskenteleville ohjelmistosuunnittelijoille.",
      buttonText: "Lue koko artikkeli",
    },
  },
};

// ---------------------------------------------------------------------------

function mergeByIndex(items, overrides) {
  return items.map((item, i) => ({ ...item, ...(overrides?.[i] ?? {}) }));
}

function mergeById(items, overrides) {
  return items.map((item) => {
    const o = overrides?.[item.id];
    if (!o) return item;
    return {
      ...item,
      ...o,
      action: o.action ? { ...item.action, ...o.action } : item.action,
    };
  });
}

const cache = {};

export function getContent(lang) {
  if (cache[lang]) return cache[lang];

  const base = {
    nav: data.nav,
    skills: data.skills,
    experience: data.experience,
    education: data.education,
    recommendations: data.recommendations,
    projects: data.projects,
    publications: data.publications,
    researchGateProfile: data.researchGateProfile,
    contact: data.contact,
  };

  if (lang !== "fi") {
    cache[lang] = base;
    return base;
  }

  cache[lang] = {
    ...base,
    nav: data.nav.map((n) => ({ ...n, label: fi.nav[n.href] ?? n.label })),
    skills: mergeByIndex(data.skills, fi.skills),
    experience: mergeByIndex(data.experience, fi.experience),
    education: mergeByIndex(data.education, fi.education),
    projects: mergeById(data.projects, fi.projects),
    recommendations: mergeById(data.recommendations, fi.recommendations),
    publications: mergeById(data.publications, fi.publications),
  };
  return cache[lang];
}

export const LANGS = ["en", "fi"];

export const ui = {
  en: {
    siteTitle: "Shyam Portfolio",
    metaDescription:
      "Portfolio of Shyam (Matti) Bhetuwal — AI & Software Engineer based in Helsinki, Finland.",

    controls: {
      language: "Language",
      switchToLang: "Switch language to Finnish",
      langButton: "FI",
      theme: "Theme",
      toLight: "Switch to light mode",
      toDark: "Switch to dark mode",
      menu: "Toggle navigation menu",
      closeMenu: "Close menu",
    },

    navigation: {
      aiInfo: "AI Info",
      openSourceProjects: "Open Source Projects",
    },

    hero: {
      photoAlt: "Portrait of Shyam",
      hello: "Hello World, I'm",
      title: "AI & Software Engineer",
      subtitle:
        "Engineering multimodal AI, full-stack software, and intelligent systems for real-world applications.",
      profile:
        '"Rapid advancements in AI is changing how the world works. I research and build intelligent software systems that bring AI and machine learning models into real-world applications. My work combines software engineering, multimodal AI, MLLMs, training models, transfer learning, LLMs, computer vision, data, and sensor-driven systems to turn complex research ideas into practical solutions."',
      viewProjects: "Works & Projects",
      requestCv: "Request CV",
      contactMe: "Contact Me",
      proof: [
        "Multimodal AI",
        "Computer Vision",
        "AIoT Systems",
        "Full-Stack",
        "Applied Research",
        "3+ Publications",
      ],
      location: "Helsinki, Finland",
      years: "8+ years in AI, Software Engineering and Finland",
      availability: {
        label: "Available for",
        roles: "Full-stack / AI / data engineering roles",
        workRight: "Unrestricted work right in Finland",
        notice: "Notice period: Negotiable",
      },
    },

    about: {
      title: "About Myself",
      text: "I am working as Lead AI and Software Engineer and graduated with a Master\u2019s Degree in Software and AI Data Engineering from the University of Turku.",
      tabs: {
        skills: "Skills",
        experiences: "Experiences",
        education: "Education",
      },
      recommendationSection: {
        email: "Email",
        unavailable: "No recommendations available.",
        linkedInNote: "Recommendations are publicly available on LinkedIn",
        linkedInButton: "LinkedIn Recommendations",
      },
    },

    projects: {
      title: "Works & Projects",
      viewCaseStudy: "View Case Study",
      filters: {
        all: "All",
        ai: "AI / ML",
        fullStack: "Full-Stack",
        data: "Data",
        research: "Research",
      },
      projectCount: (count) => `${count} project${count === 1 ? "" : "s"}`,
      caseStudy: {
        role: "My role",
        challenge: "Challenge",
        approach: "Approach",
        result: "Outcome",
        technologies: "Technologies",
        close: "Close",
      },
    },

    publications: {
      title: "Publications Based on My Research and Development work",
      text: "Selected research output from my AIoT and machine-vision work at the University of Turku. Full text linked where publicly available.",
      view: "View on ResearchGate",
      profile: "View Full ResearchGate Profile",
      titlesNote: "", // only needed in Finnish
    },

    contact: {
      title: "Contact Me",
      info: "Contact Info",
      social: "GitHub & LinkedIn",
      requestCv: "Request CV",
      name: "Full Name",
      email: "Email",
      message: "Message",
      send: "Send Email",
      sending: "Sending...",
      sent: "Message sent — thank you!",
      failed: "Something went wrong — please email me directly.",
      honeypot: "Don't fill this out:",
    },

    cv: {
      confirm: "Do you want to request my CV via email?",
      subject: "Requesting Your CV",
      body: "Hi Shyam,\n\nI would like to request a copy of your CV.\nThank you!",
      yes: "Thanks for your interest! Your email app will open to request my CV.",
      no: "No problem! You can request if you need anytime later also.",
    },

    footer:
      "© 2026 Shyam Bhetuwal. All rights reserved. | Personal data presented in this profile and shared through this profile is protected and intended to be handled in accordance with applicable European data protection law (GDPR).",
  },

  fi: {
    siteTitle: "Shyamin portfolio",
    metaDescription:
      "Shyam (Matti) Bhetuwalin portfolio — tekoäly- ja ohjelmistoinsinööri Helsingistä.",

    controls: {
      language: "Kieli",
      switchToLang: "Vaihda kieli englanniksi",
      langButton: "EN",
      theme: "Teema",
      toLight: "Vaihda vaaleaan teemaan",
      toDark: "Vaihda tummaan teemaan",
      menu: "Avaa tai sulje valikko",
      closeMenu: "Sulje valikko",
    },

    navigation: {
      aiInfo: "Tietoa tekoälystä",
      openSourceProjects: "Avoimen lähdekoodin projektit",
    },

    hero: {
      photoAlt: "Shyamin muotokuva",
      hello: "Hei maailma, olen",
      title: "Tekoäly- ja ohjelmistoinsinööri",
      subtitle:
        "Rakennan multimodaalista tekoälyä, full-stack-ohjelmistoja ja älykkäitä järjestelmiä todellisiin käyttötarkoituksiin.",
      profile:
        '"Tekoälyn nopea kehitys muuttaa tapaa, jolla maailma toimii. Tutkin ja rakennan älykkäitä ohjelmistojärjestelmiä, jotka tuovat tekoäly- ja koneoppimismallit todellisiin sovelluksiin. Työni yhdistää ohjelmistotekniikan, multimodaalisen tekoälyn, MLLM-mallit, mallien koulutuksen, siirto-oppimisen, LLM-mallit, konenäön, datan ja anturipohjaiset järjestelmät, jotta monimutkaiset tutkimusideat saadaan muutettua käytännön ratkaisuiksi."',
      viewProjects: "Katso projektit",
      requestCv: "Pyydä CV",
      contactMe: "Ota yhteyttä",
      proof: [
        "Multimodaalinen tekoäly",
        "Konenäkö",
        "AIoT-järjestelmät",
        "Full-stack",
        "Soveltava tutkimus",
        "3+ julkaisua",
      ],
      location: "Helsinki, Suomi",
      years: "8+ vuotta AI- ja ohjelmistokehitystä Suomessa",
      availability: {
        label: "Saatavilla",
        roles: "Full-stack-, tekoäly- tai data-insinöörin tehtäviin",
        workRight: "Rajoittamaton työoikeus Suomessa",
        notice: "Ilmoitusaika: Neuvoteltavissa",
      },
    },

    about: {
      title: "Tietoa minusta",
      text: "Työskentelen johtavana tekoäly- ja ohjelmistoinsinöörinä ja valmistuin maisteriksi (Software and AI Data Engineering) Turun yliopistosta.",
      tabs: {
        skills: "Taidot",
        experiences: "Työkokemus",
        education: "Koulutus",
        recommendations: "Suositukset",
      },
      recommendationSection: {
        email: "Sähköposti",
        unavailable: "Suosituksia ei ole saatavilla.",
        linkedInNote: "Suositukset ovat luettavissa LinkedInissä",
        linkedInButton: "Suositukset LinkedInissä",
      },
    },

    projects: {
      title: "Työt & Projektit",
      viewCaseStudy: "Näytä tapaustutkimus",
      filters: {
        all: "Kaikki",
        ai: "Tekoäly / koneoppiminen",
        fullStack: "Full-stack",
        data: "Data",
        research: "Tutkimus",
      },
      projectCount: (count) => `${count} projektia`,
      caseStudy: {
        role: "Roolini",
        challenge: "Haaste",
        approach: "Ratkaisu",
        result: "Tulos",
        technologies: "Teknologiat",
        close: "Sulje",
      },
    },

    publications: {
      title: "Julkaisut tutkimus- ja kehitystyöstäni",
      text: "Valikoituja tutkimustuloksia AIoT- ja konenäkötyöstäni Turun yliopistossa. Kokoteksti on linkitetty, kun se on julkisesti saatavilla.",
      view: "Katso ResearchGatessa",
      profile: "Katso koko ResearchGate-profiili",
      titlesNote:
        "Julkaisujen nimet on esitetty alkuperäisellä englannin kielellä.",
    },

    contact: {
      title: "Ota yhteyttä",
      info: "Yhteystiedot",
      social: "GitHub ja LinkedIn",
      requestCv: "Pyydä CV",
      name: "Koko nimi",
      email: "Sähköposti",
      message: "Viesti",
      send: "Lähetä viesti",
      sending: "Lähetetään...",
      sent: "Viesti lähetetty — kiitos!",
      failed: "Jokin meni pieleen — lähetä minulle sähköpostia suoraan.",
      honeypot: "Älä täytä tätä:",
    },

    cv: {
      confirm: "Haluatko pyytää CV:ni sähköpostitse?",
      subject: "CV-pyyntö",
      body: "Hei Shyam,\n\nhaluaisin pyytää kopion CV:stäsi.\nKiitos!",
      yes: "Kiitos kiinnostuksestasi! Sähköpostisovelluksesi avautuu CV-pyyntöä varten.",
      no: "Ei hätää! Voit pyytää CV:tä myöhemminkin, kun tarvitset sitä.",
    },

    footer:
      "© 2026 Shyam Bhetuwal. Kaikki oikeudet pidätetään. | Tässä profiilissa esitettyjä ja profiilin kautta jaettuja henkilötietoja suojataan ja niitä käsitellään sovellettavan Euroopan tietosuojalainsäädännön (GDPR) mukaisesti.",
  },
};

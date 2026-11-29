export type GrowthModule = { id: string; title: string; description: string; href?: string };
export type IndustryPack = { id: string; title: string; moduleIds: string[]; capabilities: string[] };
export const growthModules: GrowthModule[] = [
  {
    "id": "organization",
    "title": "Organisasjon",
    "description": "Team, roller, avdelinger og konsern",
    "href": undefined
  },
  {
    "id": "projects",
    "title": "Prosjekter",
    "description": "Prosjekter og hosting",
    "href": undefined
  },
  {
    "id": "canvas",
    "title": "Infinite Canvas",
    "description": "Felles arbeidsflate",
    "href": undefined
  },
  {
    "id": "customers",
    "title": "Kunder",
    "description": "CRM",
    "href": undefined
  },
  {
    "id": "booking",
    "title": "Booking",
    "description": "Reservasjoner",
    "href": "/booking"
  },
  {
    "id": "hours",
    "title": "Tid",
    "description": "Timeregistrering",
    "href": undefined
  },
  {
    "id": "analytics",
    "title": "Statistikk",
    "description": "Analyse",
    "href": undefined
  },
  {
    "id": "insights",
    "title": "Insights",
    "description": "Intern og offentlig publisering"
  },
  {
    "id": "standards",
    "title": "Standards",
    "description": "Lisenser, avtaler, maler og kodekonvensjoner"
  },
  {
    "id": "branding",
    "title": "Branding",
    "description": "Design tokens og merkevare"
  },
  {
    "id": "finance",
    "title": "Økonomi",
    "description": "Budsjett og fakturaintegrasjon"
  },
  {
    "id": "people",
    "title": "People",
    "description": "HR, HMS og kompetanse"
  },
  {
    "id": "assets",
    "title": "Eiendeler",
    "description": "Utstyr og vedlikehold"
  },
  {
    "id": "inventory",
    "title": "Lager",
    "description": "Varer og innkjøp"
  },
  {
    "id": "compliance",
    "title": "Etterlevelse",
    "description": "Avvik og revisjon"
  },
  {
    "id": "sign",
    "title": "Sign",
    "description": "Avtaler og godkjenning"
  },
  {
    "id": "academy",
    "title": "Academy",
    "description": "Opplæring"
  },
  {
    "id": "decision",
    "title": "Decision Engine",
    "description": "Beslutningsstøtte"
  },
  {
    "id": "automation",
    "title": "Automatisering",
    "description": "Arbeidsflyt"
  },
  {
    "id": "integrations",
    "title": "Integrasjoner",
    "description": "API og eksterne tjenester"
  }
];
export const industryPacks: IndustryPack[] = [
  {
    "id": "food",
    "title": "Mat og servering",
    "moduleIds": [
      "booking",
      "inventory",
      "people",
      "compliance"
    ],
    "capabilities": [
      "Matbestilling",
      "QR-meny",
      "Kjøkkendisplay",
      "Allergener",
      "Matsvinn"
    ]
  },
  {
    "id": "transport",
    "title": "Transport og logistikk",
    "moduleIds": [
      "assets",
      "people",
      "projects",
      "compliance"
    ],
    "capabilities": [
      "Førerkortklasser og utløp",
      "Sjåførkompetanse",
      "Kjøretøy",
      "Ruteplanlegging",
      "Leveranser"
    ]
  },
  {
    "id": "construction",
    "title": "Bygg og håndverk",
    "moduleIds": [
      "projects",
      "assets",
      "hours",
      "compliance"
    ],
    "capabilities": [
      "Arbeidsordre",
      "Befaring",
      "Materialer",
      "HMS-sjekklister"
    ]
  },
  {
    "id": "retail",
    "title": "Handel og netthandel",
    "moduleIds": [
      "customers",
      "inventory",
      "analytics",
      "integrations"
    ],
    "capabilities": [
      "Produktkatalog",
      "Ordre",
      "Retur",
      "Leverandører"
    ]
  },
  {
    "id": "technology",
    "title": "Teknologi og IT",
    "moduleIds": [
      "projects",
      "standards",
      "integrations",
      "canvas"
    ],
    "capabilities": [
      "Kodekonvensjoner",
      "GitHub-integrasjon",
      "Driftsovervåking",
      "Support"
    ]
  },
  {
    "id": "nonprofit",
    "title": "Foreninger og frivillighet",
    "moduleIds": [
      "organization",
      "finance",
      "insights",
      "booking"
    ],
    "capabilities": [
      "Medlemsregister",
      "Kontingent",
      "Frivillige",
      "Avstemning",
      "Donasjoner"
    ]
  },
  {
    "id": "service",
    "title": "Service og velvære",
    "moduleIds": [
      "booking",
      "customers",
      "hours"
    ],
    "capabilities": [
      "Kapasitet",
      "Romreservasjon",
      "Gavekort"
    ]
  },
  {
    "id": "industry",
    "title": "Industri og produksjon",
    "moduleIds": [
      "assets",
      "inventory",
      "compliance",
      "people"
    ],
    "capabilities": [
      "Produksjonsordre",
      "Kvalitetskontroll",
      "Maskinvedlikehold",
      "Sertifikater"
    ]
  },
  {
    "id": "property",
    "title": "Eiendom og renhold",
    "moduleIds": [
      "assets",
      "booking",
      "sign",
      "projects"
    ],
    "capabilities": [
      "Byggregister",
      "Leieavtaler",
      "Inspeksjoner",
      "Arbeidsplaner"
    ]
  },
  {
    "id": "education",
    "title": "Utdanning og kurs",
    "moduleIds": [
      "academy",
      "booking",
      "people",
      "insights"
    ],
    "capabilities": [
      "Deltakere",
      "Undervisningsplan",
      "Kursbevis"
    ]
  },
  {
    "id": "culture",
    "title": "Kultur og arrangementer",
    "moduleIds": [
      "booking",
      "assets",
      "finance",
      "branding"
    ],
    "capabilities": [
      "Billetter",
      "Artister",
      "Sponsoravtaler",
      "Frivillige"
    ]
  },
  {
    "id": "agriculture",
    "title": "Landbruk og natur",
    "moduleIds": [
      "assets",
      "inventory",
      "compliance",
      "projects"
    ],
    "capabilities": [
      "Sesongplanlegging",
      "Ressursforbruk",
      "Miljørapportering"
    ]
  },
  {
    "id": "hospitality",
    "title": "Overnatting og reiseliv",
    "moduleIds": [
      "booking",
      "customers",
      "assets",
      "people"
    ],
    "capabilities": [
      "Rom og kapasitet",
      "Innsjekk",
      "Renholdsplan"
    ]
  }
];
export function suggestedModules(packIds: string[]) { const selected = new Set(industryPacks.filter(p => packIds.includes(p.id)).flatMap(p => p.moduleIds)); return growthModules.filter(m => selected.has(m.id)); }

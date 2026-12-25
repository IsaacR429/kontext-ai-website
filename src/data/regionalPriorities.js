export const sources = Object.freeze({
  "strategy": "https://www.mdenp.gov.bf/details?cHash=f3eb5ec91891049fb940bd9dc8b8172b&tx_news_pi1%5Baction%5D=detail&tx_news_pi1%5Bcontroller%5D=News&tx_news_pi1%5Bnews%5D=1134",
  "payments": "https://pispi.bceao.int/foire-aux-questions?field_categorie_faq_target_id=All",
  "invoice": "https://www.finances.gov.bf/forum/detail-actualites?cHash=d0bfd04f252df00c1e3dd7b580fe8eeb&tx_news_pi1%5Baction%5D=detail&tx_news_pi1%5Bcontroller%5D=News&tx_news_pi1%5Bnews%5D=2604",
  "relance": "https://gouvernement.gov.bf/wp-content/uploads/2026/03/PND-2026-2030__RELANCE.pdf",
  "arcop": "https://arcop.bf/informations/la-loi-005-et-ses-textes-dapplication/"
});

export const priorities = Object.freeze([
  {
    "id": "paper",
    "source": "strategy",
    "kind": "product",
    "target": "govknowledge"
  },
  {
    "id": "services",
    "source": "relance",
    "kind": "expertise",
    "target": "modernization"
  },
  {
    "id": "procurement",
    "source": "arcop",
    "kind": "product",
    "target": "govknowledge"
  },
  {
    "id": "control",
    "source": "strategy",
    "kind": "expertise",
    "target": "cybersecurity"
  },
  {
    "id": "ai",
    "source": null,
    "kind": "expertise",
    "target": "automation"
  },
  {
    "id": "payments",
    "source": "payments",
    "kind": "expertise",
    "target": "digitalFinance"
  },
  {
    "id": "invoice",
    "source": "invoice",
    "kind": "expertise",
    "target": "modernization"
  },
  {
    "id": "recovery",
    "source": null,
    "kind": "expertise",
    "target": "resilience"
  }
].map(item => Object.freeze(item)));

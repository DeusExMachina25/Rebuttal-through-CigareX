export const HISTORICAL_WASTE_MODEL = {
  leuven: 150000 * 0.65 * 8,
  hyderabad: 12500000 * 0.25 * 6,
};

export const IMPACT_METRICS = {
  water: 500,
  fibers: 12000,
  carbon: 14,
};

export const CITY_ENVIRONMENTAL_FACTORS = {
  leuven: {
    degradationTime: 15,
    drainageRiskFactor: 0.2,
    remediationCostPerUnit: 0.08,
    ecosystemSensitivity: 0.8,
  },
  hyderabad: {
    degradationTime: 9.5,
    drainageRiskFactor: 2.4,
    remediationCostPerUnit: 0.02,
    ecosystemSensitivity: 0.6,
  },
};

export const CITY_CONFIG = {
  leuven: {
    displayName: "Leuven",
    riverName: "Dijle",
    currency: "EUR",
    currencySymbol: "€",
    costMultiplier: 1,
  },
  hyderabad: {
    displayName: "Hyderabad",
    riverName: "Musi",
    currency: "INR",
    currencySymbol: "₹",
    costMultiplier: 90,
  },
};

export const RANDOM_FACTS = [
  {
    text: "Cigarette filters are made of cellulose acetate, a synthetic plastic polymer.",
    citation: "Novotny et al., Int. J. Environ. Res. Public Health (2009)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2697937/",
    cities: ["global"],
  },
  {
    text: "Globally, an estimated 4.5 trillion cigarette butts are littered each year.",
    citation: "Ocean Conservancy Coastal Cleanup Report",
    url: "https://oceanconservancy.org/work/plastics/international-coastal-cleanup/annual-data-release/",
    cities: ["global"],
  },
  {
    text: "Filters can take 10-15 years to physically degrade in open environments.",
    citation: "Slaughter et al., Tobacco Control (2011)",
    url: "https://pubmed.ncbi.nlm.nih.gov/21504921/",
    cities: ["global"],
  },
  {
    text: "Cigarette butts leach nicotine, arsenic, cadmium, and lead into soil and water.",
    citation: "Moerman & Potts, Chemosphere (2011)",
    url: "https://doi.org/10.1016/j.chemosphere.2011.05.013",
    cities: ["global"],
  },
  {
    text: "One cigarette butt can contaminate up to 500 liters of water to toxic levels.",
    citation: "San Diego State University Tobacco Research",
    url: "https://pubmed.ncbi.nlm.nih.gov/21504921/",
    cities: ["global"],
  },
  {
    text: "Cellulose acetate fibers fragment into microplastics over time.",
    citation: "Belzagui et al., Science of the Total Environment (2021)",
    url: "https://www.sciencedirect.com/science/article/pii/S0048969721034550",
    cities: ["global"],
  },
  {
    text: "Urban stormwater systems transport cigarette toxins into surface water and groundwater recharge zones.",
    citation: "U.S. EPA stormwater guidance",
    url: "https://www.epa.gov/npdes/stormwater-discharges-municipal-sources",
    cities: ["global"],
  },
  {
    text: "Pyrolysis of cigarette waste can recover carbon-rich materials for energy storage.",
    citation: "Zhang et al., Waste Management (2019)",
    url: "https://doi.org/10.1016/j.wasman.2019.04.038",
    cities: ["global"],
  },
  {
    text: "Leuven has approximately 150,000 residents within municipal limits.",
    citation: "Statbel Belgian Statistics",
    url: "https://statbel.fgov.be/en",
    cities: ["leuven"],
  },
  {
    text: "Flanders smoking prevalence is approximately 20-23% among adults.",
    citation: "Belgian Health Interview Survey",
    url: "https://www.sciensano.be/en/projects/health-interview-survey",
    cities: ["leuven"],
  },
  {
    text: "Belgium operates extended producer responsibility schemes for waste streams.",
    citation: "OVAM Policy Framework",
    url: "https://ovam.vlaanderen.be/",
    cities: ["leuven"],
  },
  {
    text: "Stormwater runoff in Belgian cities can transport pollutants toward groundwater and surface-water systems.",
    citation: "Flemish Environment Agency",
    url: "https://www.vmm.be/",
    cities: ["leuven"],
  },
  {
    text: "Hyderabad generates over 6,000 tons of solid waste daily.",
    citation: "GHMC Annual Report",
    url: "https://www.ghmc.gov.in/",
    cities: ["hyderabad"],
  },
  {
    text: "Urban India faces high plastic leakage into drainage systems.",
    citation: "CPCB Plastic Waste Report",
    url: "https://cpcb.nic.in/plastic-waste-management/",
    cities: ["hyderabad"],
  },
  {
    text: "Hyderabad's monsoon runoff intensifies litter transport into drainage, groundwater, and surface-water systems.",
    citation: "Telangana Pollution Control Board Reports",
    url: "https://tspcb.cgg.gov.in/",
    cities: ["hyderabad"],
  },
  {
    text: "Informal waste sector plays a major role in material recovery in India.",
    citation: "World Bank Urban Waste Report",
    url: "https://www.worldbank.org/en/topic/urbandevelopment/brief/solid-waste-management",
    cities: ["hyderabad"],
  },
];

export const ADDITIONAL_REFERENCES = [
  {
    label: "WHO Framework Convention on Tobacco Control (FCTC)",
    url: "https://fctc.who.int/convention/the-who-framework-convention-on-tobacco-control-an-overview",
    scope: "Global tobacco control policy",
  },
  {
    label: "Ocean Conservancy International Coastal Cleanup",
    url: "https://oceanconservancy.org/work/plastics/international-coastal-cleanup/annual-data-release/",
    scope: "Global litter and coastal debris data",
  },
  {
    label: "Central Pollution Control Board (CPCB), India",
    url: "https://cpcb.nic.in/plastic-waste-management/",
    scope: "India plastic waste rules and reporting",
  },
  {
    label: "Greater Hyderabad Municipal Corporation (GHMC)",
    url: "https://www.ghmc.gov.in/",
    scope: "Hyderabad municipal solid waste context",
  },
  {
    label: "Flemish Waste Agency (OVAM)",
    url: "https://ovam.vlaanderen.be/",
    scope: "Flanders waste policy context",
  },
  {
    label: "San Diego State University tobacco research",
    url: "https://pubmed.ncbi.nlm.nih.gov/21504921/",
    scope: "Cigarette butt toxicity research",
  },
  {
    label: "Tobacco Control Journal (BMJ)",
    url: "https://tobaccocontrol.bmj.com/",
    scope: "Peer-reviewed tobacco control literature",
  },
];

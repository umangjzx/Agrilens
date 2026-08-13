/**
 * Curated reference data on major central government agriculture schemes.
 * There is no live public API for this (myscheme.gov.in's backend requires
 * an internal auth token not available to third parties, and data.gov.in
 * has no general schemes catalog) — unlike weather/market prices, this is
 * fundamentally not time-series data that needs polling, so a periodically
 * reviewed curated list is the correct approach, not a live integration.
 * Eligibility/benefit figures can change in government budgets — always
 * verify on the scheme's official portal before applying (see UI disclaimer).
 */
const SCHEMES = [
  {
    id: 'pm-kisan',
    name: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
    description: 'Income support of ₹6,000/year to eligible farmer families, paid in three installments.',
    eligibility: 'Small and marginal landholding farmer families.',
    benefits: '₹6,000 per year direct income support.',
    applicationProcess: 'Apply online via the PM-KISAN portal or through your local Common Service Centre (CSC).',
    category: 'Income Support',
  },
  {
    id: 'pmfby',
    name: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    description: 'Crop insurance scheme protecting farmers against crop loss due to natural calamities, pests, or disease.',
    eligibility: 'All farmers growing notified crops in notified areas, including sharecroppers and tenant farmers.',
    benefits: 'Low premium crop insurance with claim payouts for yield loss.',
    applicationProcess: 'Apply through banks, CSCs, or the national crop insurance portal before the cut-off date each season.',
    category: 'Insurance',
  },
  {
    id: 'soil-health-card',
    name: 'Soil Health Card Scheme',
    description: 'Provides farmers with soil nutrient status and crop-wise fertilizer recommendations.',
    eligibility: 'All farmers with cultivable land.',
    benefits: 'Free soil testing and a personalized soil health card every 2 years.',
    applicationProcess: 'Contact your local Krishi Vigyan Kendra (KVK) or agriculture department office.',
    category: 'Soil & Advisory',
  },
  {
    id: 'kcc',
    name: 'Kisan Credit Card (KCC)',
    description: 'Provides farmers with affordable, timely credit for cultivation and other needs.',
    eligibility: 'Farmers, tenant farmers, and sharecroppers.',
    benefits: 'Short-term credit at subsidized interest rates, flexible repayment aligned to harvest cycles.',
    applicationProcess: 'Apply at any nationalized bank, regional rural bank, or cooperative bank branch.',
    category: 'Credit',
  },
  {
    id: 'pmksy',
    name: 'Pradhan Mantri Krishi Sinchayee Yojana (PMKSY)',
    description: 'Promotes water-use efficiency through micro-irrigation (drip/sprinkler) subsidies.',
    eligibility: 'Farmers investing in approved micro-irrigation systems.',
    benefits: 'Subsidy of up to 55% on drip/sprinkler irrigation equipment.',
    applicationProcess: 'Apply through the state agriculture/horticulture department portal.',
    category: 'Irrigation',
  },
  {
    id: 'pkvy',
    name: 'Paramparagat Krishi Vikas Yojana (PKVY)',
    description: 'Promotes cluster-based organic farming, from input support to certification and market linkage.',
    eligibility: 'Farmer groups/clusters willing to adopt organic farming practices.',
    benefits: 'Financial assistance for organic inputs, certification, and cluster support over a 3-year cycle.',
    applicationProcess: 'Apply through your state agriculture department by forming or joining a registered farmer cluster.',
    category: 'Organic Farming',
  },
  {
    id: 'enam',
    name: 'e-NAM (National Agriculture Market)',
    description: 'An online trading platform integrating APMC mandis nationwide for transparent, auction-based price discovery.',
    eligibility: 'Farmers registered with a participating APMC/mandi.',
    benefits: 'Access to a wider pool of buyers and transparent pricing, reducing dependence on local middlemen.',
    applicationProcess: 'Register through your local mandi or the e-NAM portal (enam.gov.in).',
    category: 'Market Access',
  },
  {
    id: 'rkvy',
    name: 'Rashtriya Krishi Vikas Yojana (RKVY)',
    description: 'State-driven funding for agriculture and allied-sector infrastructure, value chains, and innovation projects.',
    eligibility: 'Varies by state; typically routed through state agriculture departments and implementing agencies.',
    benefits: 'Funding support for infrastructure, value chains, and innovative farming projects chosen at the state level.',
    applicationProcess: 'Apply through your state agriculture department, as project selection is state-driven.',
    category: 'Infrastructure',
  },
  {
    id: 'nfsm',
    name: 'National Food Security Mission (NFSM)',
    description: 'Aims to raise production of rice, wheat, pulses, coarse cereals, and commercial crops through improved inputs and practices.',
    eligibility: 'Farmers growing notified crops in NFSM-targeted districts.',
    benefits: 'Subsidized seeds, farm implements, and cropping-system demonstrations.',
    applicationProcess: 'Contact your local agriculture department or Krishi Vigyan Kendra (KVK).',
    category: 'Productivity',
  },
  {
    id: 'smam',
    name: 'Sub-Mission on Agricultural Mechanization (SMAM)',
    description: 'Subsidizes farm machinery purchases and supports Custom Hiring Centres to improve access to mechanization.',
    eligibility: 'Individual farmers (priority to small/marginal, SC/ST, and women farmers) and registered Custom Hiring Centres/FPOs.',
    benefits: 'Subsidy on eligible farm machinery, typically higher for small/marginal and priority-category farmers.',
    applicationProcess: 'Apply via your state’s SMAM portal or district agriculture office.',
    category: 'Farm Mechanization',
  },
  {
    id: 'aif',
    name: 'Agriculture Infrastructure Fund (AIF)',
    description: 'Medium- to long-term debt financing for post-harvest management infrastructure and community farming assets.',
    eligibility: 'Farmers, FPOs, cooperatives, agri-entrepreneurs, and state/central agencies.',
    benefits: 'Interest subvention on loans up to ₹2 crore, plus credit guarantee support.',
    applicationProcess: 'Apply through the AIF portal (agriinfra.dac.gov.in) or participating banks.',
    category: 'Infrastructure',
  },
  {
    id: 'pm-kmy',
    name: 'Pradhan Mantri Kisan Maandhan Yojana (PM-KMY)',
    description: 'A voluntary pension scheme giving small and marginal farmers social security in old age.',
    eligibility: 'Small and marginal farmers aged 18–40 with cultivable landholding up to 2 hectares.',
    benefits: 'Monthly pension after age 60, funded by matching farmer and government contributions.',
    applicationProcess: 'Enroll through a Common Service Centre (CSC) with Aadhaar and bank account details.',
    category: 'Pension',
  },
  {
    id: 'fpo-10000',
    name: 'Formation and Promotion of 10,000 FPOs',
    description: 'Supports formation of Farmer Producer Organisations to give small farmers collective bargaining power and market access.',
    eligibility: 'Groups of farmers willing to form a registered FPO (minimum member thresholds vary by region).',
    benefits: 'Financial assistance for FPO formation, matching equity grants, and credit guarantee support.',
    applicationProcess: 'Apply through designated Implementing Agencies (e.g., NABARD, SFAC) or a Cluster Based Business Organisation.',
    category: 'Producer Organizations',
  },
  {
    id: 'miss',
    name: 'Modified Interest Subvention Scheme (MISS)',
    description: 'Lowers the effective interest rate on short-term crop loans, including via Kisan Credit Card, for farmers who repay on time.',
    eligibility: 'Farmers availing short-term crop loans up to ₹3 lakh through KCC.',
    benefits: 'Reduced effective interest rate combining interest subvention with a prompt-repayment incentive.',
    applicationProcess: 'Applied automatically through your bank when availing a KCC loan; no separate application needed.',
    category: 'Credit',
  },
  {
    id: 'pmmsy',
    name: 'Pradhan Mantri Matsya Sampada Yojana (PMMSY)',
    description: 'Comprehensive scheme for sustainable development of the fisheries sector, covering aquaculture, infrastructure, and value chains.',
    eligibility: 'Fish farmers, fishers, fish workers, FPOs, and entrepreneurs in the fisheries sector.',
    benefits: 'Subsidy support for ponds, hatcheries, cold storage, and other fisheries infrastructure.',
    applicationProcess: 'Apply through your state fisheries department or the PMMSY portal.',
    category: 'Livestock & Fisheries',
  },
  {
    id: 'gokul-mission',
    name: 'Rashtriya Gokul Mission',
    description: 'Focused on conservation and development of indigenous cattle breeds and improving milk productivity.',
    eligibility: 'Livestock farmers and breeders participating in approved breeding programs.',
    benefits: 'Support for artificial insemination, breed improvement services, and Gokul Gram establishment.',
    applicationProcess: 'Contact your state animal husbandry department or local veterinary/livestock development office.',
    category: 'Livestock & Fisheries',
  },
];

function getSchemes({ search, category } = {}) {
  let results = SCHEMES;
  if (category) results = results.filter((s) => s.category.toLowerCase() === category.toLowerCase());
  if (search) {
    const q = search.toLowerCase();
    results = results.filter(
      (s) => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)
    );
  }
  return { demoMode: false, schemes: results };
}

module.exports = { getSchemes, SCHEMES };

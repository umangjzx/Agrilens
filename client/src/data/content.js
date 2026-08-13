export const FEATURES = [
  { icon: 'crop', title: 'AI Crop Recommendation', desc: 'Get the best crop choice for your soil type, season, and region.' },
  { icon: 'disease', title: 'Disease Detection', desc: 'Spot early signs of infection from a single leaf photograph.' },
  { icon: 'soil', title: 'Soil Analysis', desc: 'Understand NPK, pH, and moisture levels at a glance.' },
  { icon: 'weather', title: 'Weather Intelligence', desc: 'Hyperlocal 7-day forecasts tuned for farm decisions.' },
  { icon: 'irrigation', title: 'Smart Irrigation', desc: 'Water only when and where the crop actually needs it.' },
  { icon: 'fertilizer', title: 'Fertilizer Guidance', desc: 'Precise nutrient recommendations based on your soil data.' },
  { icon: 'yield', title: 'Yield Prediction', desc: 'Forecast harvest volume and revenue weeks ahead of season.' },
  { icon: 'market', title: 'Market Intelligence', desc: 'Sell at the right time with predictive market pricing.' },
  { icon: 'assistant', title: 'AI Farming Assistant', desc: 'A 24×7 conversational assistant for every farming question.' },
  { icon: 'analytics', title: 'Analytics Dashboard', desc: 'One clear view of health, weather, soil, and market data.' },
  { icon: 'scheme', title: 'Government Schemes', desc: 'Discover subsidies and schemes matched to your farm profile.' },
  { icon: 'farm', title: 'Multi-Farm Management', desc: 'Track every field you manage from a single account.' },
];

export const TESTIMONIALS = [
  { name: 'Ramesh Patil', role: 'Cotton Farmer, Maharashtra', text: 'AgriLens caught a blight outbreak two weeks before I would have noticed it myself.' },
  { name: 'Lakshmi Naidu', role: 'Rice Grower, Andhra Pradesh', text: 'The irrigation scheduling cut my water usage by nearly a third without hurting yield.' },
  { name: 'Suresh Kumar', role: 'Vegetable Farmer, Punjab', text: 'I use the chatbot every morning — it feels like having an agronomist in my pocket.' },
  { name: 'Anita Devi', role: 'Wheat Farmer, Uttar Pradesh', text: 'Market price prediction helped me time my sale and get a better rate this season.' },
];

export const FAQS = [
  { q: 'How accurate is the disease detection?', a: "Disease Detection runs a real 38-class CNN trained on the PlantVillage dataset, via ONNX. It's a small, lightweight model rather than a production-grade one, so treat results as a starting point — confidence is noticeably lower on real-world 'in the wild' photos than on clean lab-background ones." },
  { q: 'Does AgriLens work without a strong internet connection?', a: 'The interface is lightweight and works on slow connections; disease scans and chat require connectivity to reach the API.' },
  { q: 'What crops are currently supported?', a: 'The crop recommendation and yield engines currently model 6–7 major crops out of the box, and are built to be extended.' },
  { q: 'Is my farm data kept private?', a: 'Yes — farm and scan data is tied to your account via authenticated API routes and never shared with third parties.' },
  { q: 'Can I connect a real weather or market API?', a: 'Yes — set WEATHER_API_KEY for live OpenWeatherMap data and MARKET_API_KEY for live Agmarknet mandi prices in the server .env; both switch on automatically and fall back to labeled demo data if unset.' },
];

export const PRICING = [
  { name: 'Free', price: '₹0', period: '/ month', features: ['5 scans / month', 'Basic weather alerts', 'Community support'], cta: 'Get Started' },
  { name: 'Pro', price: '₹499', period: '/ month', featured: true, features: ['Unlimited disease scans', 'Yield & market prediction', 'Priority AI chatbot', 'Irrigation scheduling'], cta: 'Start Pro Trial' },
  { name: 'Enterprise', price: 'Custom', period: '', features: ['Multi-farm dashboard', 'Drone & sensor integration', 'Dedicated account manager'], cta: 'Contact Sales' },
];

export const STATS = [
  { value: '9', label: 'Farm Intelligence Tools' },
  { value: '7', label: 'Crop Types Modeled' },
  { value: '24×7', label: 'AI Assistant' },
];

export const CROP_OPTIONS = ['Rice', 'Wheat', 'Maize', 'Cotton', 'Sugarcane', 'Chickpea (Gram)', 'Tomato'];
export const SOIL_TYPES = ['Alluvial', 'Black', 'Red', 'Laterite', 'Sandy', 'Clay', 'Loamy'];
export const IRRIGATION_TYPES = ['Drip', 'Sprinkler', 'Flood', 'Rain-fed', 'Manual'];
export const GOALS = ['Increase yield', 'Reduce cost', 'Disease prevention', 'Water conservation', 'Organic farming'];
export const LANGUAGES = [
  { code: 'en', label: 'English' }, { code: 'hi', label: 'हिंदी' }, { code: 'ta', label: 'தமிழ்' },
  { code: 'te', label: 'తెలుగు' }, { code: 'kn', label: 'ಕನ್ನಡ' }, { code: 'ml', label: 'മലയാളം' },
];

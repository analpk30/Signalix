import {
  Activity,
  AlertTriangle,
  BadgeDollarSign,
  BriefcaseBusiness,
  Building2,
  FileText,
  Globe2,
  Newspaper,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp
} from "lucide-react";

export const companies = [
  { ticker: "AAPL", name: "Apple", sector: "Consumer Electronics" },
  { ticker: "MSFT", name: "Microsoft", sector: "Cloud & Software" },
  { ticker: "NVDA", name: "Nvidia", sector: "Semiconductors" },
  { ticker: "TSLA", name: "Tesla", sector: "EV & Energy" },
  { ticker: "AMZN", name: "Amazon", sector: "Commerce & Cloud" },
  { ticker: "JPM", name: "JPMorgan", sector: "Banking" },
  { ticker: "GOOGL", name: "Google", sector: "Search & AI" }
];

export const companySnapshots = {
  AAPL: {
    name: "Apple Inc.",
    ticker: "AAPL",
    exchange: "NASDAQ",
    logo: "A",
    ceo: "Tim Cook",
    employees: "164K",
    headquarters: "Cupertino, CA",
    industry: "Consumer Electronics",
    sector: "Technology",
    country: "United States",
    ipo: "1980-12-12",
    website: "apple.com",
    marketCap: "$3.34T",
    price: "$226.21",
    change: "+1.42%",
    healthScore: 91,
    sentiment: 78,
    risk: "Medium",
    thesis: "Quality compounder with exceptional cash generation, expanding services revenue, and durable ecosystem lock-in.",
    description:
      "Apple designs consumer devices, operating systems, services, and silicon at global scale. Signalix flags services mix, AI device cycle expectations, cash returns, and China exposure as the key research threads."
  },
  MSFT: {
    name: "Microsoft Corporation",
    ticker: "MSFT",
    exchange: "NASDAQ",
    logo: "M",
    ceo: "Satya Nadella",
    employees: "221K",
    headquarters: "Redmond, WA",
    industry: "Software Infrastructure",
    sector: "Technology",
    country: "United States",
    ipo: "1986-03-13",
    website: "microsoft.com",
    marketCap: "$3.21T",
    price: "$431.80",
    change: "+0.86%",
    healthScore: 94,
    sentiment: 83,
    risk: "Low",
    thesis: "Cloud and AI platform leader with strong enterprise distribution and high recurring revenue durability.",
    description:
      "Microsoft combines Azure, productivity software, security, gaming, and AI infrastructure. Signalix highlights cloud growth, Copilot adoption, capital intensity, and regulatory review as current drivers."
  },
  NVDA: {
    name: "Nvidia Corporation",
    ticker: "NVDA",
    exchange: "NASDAQ",
    logo: "N",
    ceo: "Jensen Huang",
    employees: "29K",
    headquarters: "Santa Clara, CA",
    industry: "Semiconductors",
    sector: "Technology",
    country: "United States",
    ipo: "1999-01-22",
    website: "nvidia.com",
    marketCap: "$2.89T",
    price: "$118.11",
    change: "+2.35%",
    healthScore: 96,
    sentiment: 88,
    risk: "Medium",
    thesis: "Dominant AI accelerator supplier with extraordinary revenue momentum and a deep CUDA ecosystem moat.",
    description:
      "Nvidia supplies GPUs, networking, systems, and software for accelerated computing. Signalix tracks data-center demand, supply constraints, export controls, gross margins, and hyperscaler concentration."
  }
} as const;

export type SnapshotTicker = keyof typeof companySnapshots;

export const modules = [
  { label: "Profile", icon: Building2, status: "FMP ready" },
  { label: "Financials", icon: BadgeDollarSign, status: "FMP ready" },
  { label: "Market", icon: TrendingUp, status: "Alpha Vantage" },
  { label: "News", icon: Newspaper, status: "NewsAPI + AI" },
  { label: "SEC", icon: FileText, status: "EDGAR" },
  { label: "Macro", icon: Globe2, status: "FRED" },
  { label: "Patents", icon: Sparkles, status: "PatentsView" },
  { label: "Hiring", icon: BriefcaseBusiness, status: "Lever/Greenhouse" }
];

export const financialSeries = [
  { year: "2020", revenue: 274, netIncome: 57, fcf: 73 },
  { year: "2021", revenue: 366, netIncome: 95, fcf: 93 },
  { year: "2022", revenue: 394, netIncome: 100, fcf: 111 },
  { year: "2023", revenue: 383, netIncome: 97, fcf: 99 },
  { year: "2024", revenue: 391, netIncome: 94, fcf: 108 }
];

export const marketSeries = [
  { month: "Jan", price: 184, ma: 178, volume: 58 },
  { month: "Feb", price: 181, ma: 180, volume: 52 },
  { month: "Mar", price: 172, ma: 177, volume: 71 },
  { month: "Apr", price: 169, ma: 173, volume: 64 },
  { month: "May", price: 192, ma: 180, volume: 83 },
  { month: "Jun", price: 214, ma: 193, volume: 96 },
  { month: "Jul", price: 218, ma: 207, volume: 74 },
  { month: "Aug", price: 226, ma: 216, volume: 69 }
];

export const ratios = [
  { metric: "PE Ratio", value: "34.1x", signal: "Premium" },
  { metric: "ROE", value: "142%", signal: "Excellent" },
  { metric: "ROA", value: "29.4%", signal: "Strong" },
  { metric: "Debt / Equity", value: "1.53x", signal: "Watch" },
  { metric: "Current Ratio", value: "0.95x", signal: "Tight" },
  { metric: "Dividend Yield", value: "0.44%", signal: "Low" }
];

export const filings = [
  { form: "10-Q", date: "2026-08-01", title: "Quarterly report", signal: "Margin stability" },
  { form: "8-K", date: "2026-07-25", title: "Material event", signal: "Capital return" },
  { form: "10-K", date: "2025-11-01", title: "Annual report", signal: "Risk factors" },
  { form: "DEF 14A", date: "2025-01-10", title: "Proxy statement", signal: "Governance" }
];

export const news = [
  {
    headline: "Services revenue expected to remain a margin anchor",
    source: "Market desk",
    tone: "Positive",
    time: "2h ago"
  },
  {
    headline: "AI device cycle estimates revised upward by analysts",
    source: "Analyst note",
    tone: "Positive",
    time: "5h ago"
  },
  {
    headline: "Regulators continue reviewing app marketplace policies",
    source: "Policy wire",
    tone: "Negative",
    time: "1d ago"
  }
];

export const insightCards = [
  {
    title: "Executive Summary",
    icon: ShieldCheck,
    value: "Strong",
    body: "Revenue has stabilized, free cash flow remains elite, services mix is improving, and sentiment is constructive."
  },
  {
    title: "Investment Thesis",
    icon: TrendingUp,
    value: "Long-term Buy",
    body: "Durable ecosystem, pricing power, high-margin services, and shareholder returns offset a premium valuation."
  },
  {
    title: "Risk Detection",
    icon: AlertTriangle,
    value: "Medium",
    body: "Signalix flags valuation sensitivity, China concentration, antitrust exposure, and product-cycle execution risk."
  },
  {
    title: "Ask AI Focus",
    icon: Search,
    value: "Ready",
    body: "Suggested prompts cover earnings quality, latest filings, debt profile, AI roadmap, and competitor comparisons."
  }
];

export const alternativeSignals = [
  { label: "Patent momentum", value: 72, note: "Mixed reality and custom silicon filings rising" },
  { label: "Hiring growth", value: 64, note: "AI infrastructure and ML platform roles increasing" },
  { label: "Search interest", value: 81, note: "Consumer attention peaked around product launch events" },
  { label: "Macro sensitivity", value: 46, note: "Rates affect valuation more than operating demand" }
];

export const providerMap = [
  ["Financial Modeling Prep", "Profile, statements, ratios, earnings calendar"],
  ["Alpha Vantage", "OHLC, historical prices, RSI, MACD"],
  ["NewsAPI", "Company news collection"],
  ["SEC EDGAR", "10-K, 10-Q, 8-K, proxy filings"],
  ["Yahoo Finance", "Ratings and dividends through yfinance"],
  ["FRED", "Inflation, GDP, unemployment, rates"],
  ["PatentsView", "Patent activity and technology areas"],
  ["Greenhouse / Lever", "Hiring trends and role taxonomies"],
  ["pytrends", "Consumer search interest"]
];

export const architecture = [
  { layer: "Frontend", detail: "Next.js, React, TypeScript, Tailwind, Recharts, TanStack Table" },
  { layer: "API", detail: "FastAPI routes expose provider-agnostic company intelligence payloads" },
  { layer: "Services", detail: "Free API adapters hide FMP, Alpha Vantage, NewsAPI, EDGAR, FRED, and more" },
  { layer: "Jobs", detail: "Background refreshes cache slow feeds and normalize records" },
  { layer: "AI", detail: "OpenAI summaries, sentiment, risks, health score, and RAG over filings" },
  { layer: "Data", detail: "SQL for normalized facts, Redis for cache, pgvector/FAISS for retrieval" }
];

export const kpiTrend = [
  { name: "Revenue growth", value: 7.6, fill: "#0f766e" },
  { name: "Margin quality", value: 8.8, fill: "#1d4ed8" },
  { name: "News sentiment", value: 7.8, fill: "#b45309" },
  { name: "Balance sheet", value: 8.9, fill: "#475569" }
];

export const aiQuestions = [
  "Summarize the latest quarter.",
  "What changed in the most recent 10-K?",
  "Explain cash flow quality.",
  "Compare Apple and Microsoft.",
  "What are the biggest risks?"
];

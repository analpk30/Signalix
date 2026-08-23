"use client";

import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import {
  ArrowUpRight,
  Bot,
  CalendarClock,
  ChevronDown,
  CircleDollarSign,
  DatabaseZap,
  Download,
  ExternalLink,
  Gauge,
  Landmark,
  MessageSquareText,
  RefreshCw,
  Search,
  Table2,
  Zap
} from "lucide-react";
import {
  aiQuestions,
  alternativeSignals,
  architecture,
  companies,
  companySnapshots,
  filings,
  financialSeries,
  insightCards,
  kpiTrend,
  marketSeries,
  modules,
  news,
  providerMap,
  ratios,
  type SnapshotTicker
} from "./lib/data";

const pillClass =
  "inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-3 py-1 text-xs font-medium text-slate-700 shadow-sm";

function metricTone(value: number) {
  if (value >= 85) return "text-teal-700";
  if (value >= 70) return "text-blue-700";
  return "text-amber-700";
}

export default function Home() {
  const [ticker, setTicker] = useState<SnapshotTicker>("AAPL");
  const company = companySnapshots[ticker];

  const answer = useMemo(
    () =>
      `${company.name} screens as ${company.risk.toLowerCase()} risk with a ${company.healthScore}/100 health score. ${company.thesis}`,
    [company]
  );

  return (
    <main className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-30 border-b border-line bg-paper/92 backdrop-blur">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded bg-ink text-sm font-black text-white">
              SX
            </div>
            <div>
              <h1 className="text-lg font-black leading-none tracking-normal">Signalix</h1>
              <p className="text-xs text-slate-600">AI company intelligence terminal</p>
            </div>
          </div>

          <div className="hidden min-w-[360px] max-w-xl flex-1 items-center gap-2 rounded border border-line bg-white px-3 py-2 shadow-sm md:flex">
            <Search size={16} className="text-slate-500" />
            <input
              aria-label="Search public company"
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500"
              placeholder="Search Apple, Microsoft, Nvidia..."
            />
            <span className="rounded bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-600">
              Public
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button className="hidden size-9 place-items-center rounded border border-line bg-white text-slate-700 shadow-sm transition hover:border-slate-400 sm:grid">
              <RefreshCw size={16} />
            </button>
            <button className="inline-flex items-center gap-2 rounded bg-ink px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800">
              <Download size={16} />
              Report
            </button>
          </div>
        </div>
      </header>

      <section className="border-b border-line bg-[#efe9dc]">
        <div className="mx-auto grid max-w-[1500px] gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_380px]">
          <div>
            <div className="mb-5 flex flex-wrap items-center gap-2">
              {companies.map((item) => (
                <button
                  key={item.ticker}
                  onClick={() => setTicker(item.ticker as SnapshotTicker)}
                  className={`rounded border px-3 py-2 text-left text-sm transition ${
                    ticker === item.ticker
                      ? "border-ink bg-ink text-white"
                      : "border-line bg-white/70 text-slate-700 hover:border-slate-400"
                  }`}
                >
                  <span className="block font-bold">{item.ticker}</span>
                  <span className="block text-[11px] opacity-75">{item.sector}</span>
                </button>
              ))}
            </div>

            <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className={pillClass}>
                    <DatabaseZap size={14} /> Free APIs only
                  </span>
                  <span className={pillClass}>
                    <Bot size={14} /> AI-generated insight layer
                  </span>
                  <span className={pillClass}>
                    <Landmark size={14} /> SEC-ready research workflow
                  </span>
                </div>

                <div className="flex items-start gap-4">
                  <div className="grid size-16 shrink-0 place-items-center rounded bg-white text-2xl font-black shadow-sm ring-1 ring-line">
                    {company.logo}
                  </div>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-normal text-teal-700">
                      {company.exchange}: {company.ticker}
                    </p>
                    <h2 className="mt-1 max-w-4xl text-4xl font-black leading-[0.98] tracking-normal sm:text-6xl">
                      {company.name}
                    </h2>
                    <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700">
                      {company.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
                <div className="rounded border border-line bg-white p-4 shadow-sm">
                  <p className="text-xs font-semibold uppercase text-slate-500">Market Cap</p>
                  <p className="mt-1 text-2xl font-black">{company.marketCap}</p>
                </div>
                <div className="rounded border border-line bg-white p-4 shadow-sm">
                  <p className="text-xs font-semibold uppercase text-slate-500">Live Price</p>
                  <p className="mt-1 flex items-end gap-2 text-2xl font-black">
                    {company.price}
                    <span className="pb-1 text-sm font-bold text-teal-700">{company.change}</span>
                  </p>
                </div>
                <div className="rounded border border-line bg-white p-4 shadow-sm">
                  <p className="text-xs font-semibold uppercase text-slate-500">AI Health Score</p>
                  <p className={`mt-1 text-2xl font-black ${metricTone(company.healthScore)}`}>
                    {company.healthScore}/100
                  </p>
                </div>
              </div>
            </div>
          </div>

          <aside className="rounded border border-line bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-black">Executive Profile</h3>
              <button className="size-8 rounded border border-line text-slate-600">
                <ExternalLink className="mx-auto" size={15} />
              </button>
            </div>
            <dl className="grid grid-cols-2 gap-3 text-sm">
              {[
                ["CEO", company.ceo],
                ["Employees", company.employees],
                ["HQ", company.headquarters],
                ["Industry", company.industry],
                ["Sector", company.sector],
                ["Country", company.country],
                ["IPO", company.ipo],
                ["Website", company.website]
              ].map(([label, value]) => (
                <div key={label} className="border-t border-line pt-3">
                  <dt className="text-xs font-semibold uppercase text-slate-500">{label}</dt>
                  <dd className="mt-1 font-semibold text-slate-800">{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1500px] gap-4 px-4 py-5 sm:px-6 lg:grid-cols-4">
        {insightCards.map((card) => {
          const Icon = card.icon;
          return (
            <article key={card.title} className="rounded border border-line bg-white p-4 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <Icon size={18} className="text-teal-700" />
                <span className="rounded bg-slate-100 px-2 py-1 text-[11px] font-bold text-slate-600">
                  AI
                </span>
              </div>
              <p className="text-xs font-semibold uppercase text-slate-500">{card.title}</p>
              <h3 className="mt-1 text-xl font-black">{card.value}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{card.body}</p>
            </article>
          );
        })}
      </section>

      <section className="mx-auto grid max-w-[1500px] gap-5 px-4 pb-8 sm:px-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="grid gap-5">
          <div className="rounded border border-line bg-white p-5 shadow-sm">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase text-slate-500">Financial statements</p>
                <h3 className="text-2xl font-black">Revenue, profit, and cash generation</h3>
              </div>
              <button className="inline-flex items-center gap-2 rounded border border-line px-3 py-2 text-sm font-semibold">
                Annual
                <ChevronDown size={15} />
              </button>
            </div>
            <div className="h-[310px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={financialSeries}>
                  <defs>
                    <linearGradient id="revenue" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="5%" stopColor="#0f766e" stopOpacity={0.32} />
                      <stop offset="95%" stopColor="#0f766e" stopOpacity={0.03} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#e7e1d6" vertical={false} />
                  <XAxis dataKey="year" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Area type="monotone" dataKey="revenue" stroke="#0f766e" fill="url(#revenue)" strokeWidth={3} />
                  <Line type="monotone" dataKey="netIncome" stroke="#1d4ed8" strokeWidth={3} dot={false} />
                  <Line type="monotone" dataKey="fcf" stroke="#b45309" strokeWidth={3} dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="rounded border border-line bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-black">Financial Ratios</h3>
                <CircleDollarSign size={18} className="text-teal-700" />
              </div>
              <div className="divide-y divide-line">
                {ratios.map((ratio) => (
                  <div key={ratio.metric} className="grid grid-cols-[1fr_auto_auto] items-center gap-3 py-3 text-sm">
                    <span className="font-semibold text-slate-700">{ratio.metric}</span>
                    <span className="font-black">{ratio.value}</span>
                    <span className="rounded bg-slate-100 px-2 py-1 text-[11px] font-bold text-slate-600">
                      {ratio.signal}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded border border-line bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-black">Stock Dashboard</h3>
                <Gauge size={18} className="text-blue-700" />
              </div>
              <div className="h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={marketSeries}>
                    <CartesianGrid stroke="#e7e1d6" vertical={false} />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} />
                    <YAxis tickLine={false} axisLine={false} />
                    <Tooltip />
                    <Line type="monotone" dataKey="price" stroke="#1d4ed8" strokeWidth={3} dot={false} />
                    <Line type="monotone" dataKey="ma" stroke="#0f766e" strokeWidth={2} dot={false} strokeDasharray="6 5" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-5">
          <div className="rounded border border-line bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase text-slate-500">AI News Summary</p>
                <h3 className="text-xl font-black">Today&apos;s market read</h3>
              </div>
              <span className="rounded bg-teal-50 px-3 py-1 text-sm font-black text-teal-700">
                {company.sentiment}% positive
              </span>
            </div>
            <div className="space-y-3">
              {news.map((item) => (
                <article key={item.headline} className="rounded border border-line bg-slate-50 p-3">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="text-xs font-bold text-slate-500">{item.source} · {item.time}</span>
                    <span className={`text-xs font-black ${item.tone === "Negative" ? "text-amber-700" : "text-teal-700"}`}>
                      {item.tone}
                    </span>
                  </div>
                  <p className="text-sm font-semibold leading-5">{item.headline}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded border border-line bg-ink p-5 text-white shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xl font-black">Ask AI</h3>
              <MessageSquareText size={18} />
            </div>
            <p className="mb-4 rounded bg-white/10 p-3 text-sm leading-6 text-slate-100">{answer}</p>
            <div className="flex flex-wrap gap-2">
              {aiQuestions.map((question) => (
                <button key={question} className="rounded border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white">
                  {question}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-[1500px] gap-5 px-4 py-8 sm:px-6 xl:grid-cols-[1fr_1fr_1fr]">
          <div className="rounded border border-line p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xl font-black">SEC Filings</h3>
              <FileButton />
            </div>
            <div className="divide-y divide-line">
              {filings.map((filing) => (
                <div key={`${filing.form}-${filing.date}`} className="grid grid-cols-[64px_1fr_auto] items-center gap-3 py-3 text-sm">
                  <span className="font-black">{filing.form}</span>
                  <span>
                    <span className="block font-semibold">{filing.title}</span>
                    <span className="block text-xs text-slate-500">{filing.date}</span>
                  </span>
                  <span className="rounded bg-slate-100 px-2 py-1 text-[11px] font-bold text-slate-600">{filing.signal}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded border border-line p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xl font-black">Alternative Signals</h3>
              <Zap size={18} className="text-amber-700" />
            </div>
            <div className="space-y-4">
              {alternativeSignals.map((signal) => (
                <div key={signal.label}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-bold">{signal.label}</span>
                    <span className="font-black">{signal.value}/100</span>
                  </div>
                  <div className="h-2 rounded bg-slate-100">
                    <div className="h-2 rounded bg-teal-700" style={{ width: `${signal.value}%` }} />
                  </div>
                  <p className="mt-1 text-xs leading-5 text-slate-500">{signal.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded border border-line p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xl font-black">Health Components</h3>
              <ActivityIcon />
            </div>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={kpiTrend} layout="vertical" margin={{ left: 18 }}>
                  <CartesianGrid stroke="#e7e1d6" horizontal={false} />
                  <XAxis type="number" hide domain={[0, 10]} />
                  <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} width={110} />
                  <Tooltip />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {kpiTrend.map((entry) => (
                      <Cell key={entry.name} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1500px] gap-5 px-4 py-8 sm:px-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs font-semibold uppercase text-slate-500">Provider-agnostic architecture</p>
          <h3 className="mt-1 text-3xl font-black">Free APIs now, paid data later</h3>
          <p className="mt-3 max-w-2xl leading-7 text-slate-700">
            Signalix keeps provider details behind backend services. The frontend consumes normalized company intelligence, so Bloomberg, PitchBook, Polygon, or FactSet can replace free providers without changing dashboard logic.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {modules.map((mod) => {
              const Icon = mod.icon;
              return (
                <div key={mod.label} className="rounded border border-line bg-white p-3 shadow-sm">
                  <Icon size={18} className="mb-3 text-teal-700" />
                  <p className="font-black">{mod.label}</p>
                  <p className="mt-1 text-xs text-slate-500">{mod.status}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded border border-line bg-white p-5 shadow-sm">
            <h4 className="mb-3 font-black">Free provider map</h4>
            <div className="space-y-3">
              {providerMap.map(([provider, purpose]) => (
                <div key={provider} className="rounded border border-line bg-slate-50 p-3">
                  <p className="text-sm font-black">{provider}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">{purpose}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded border border-line bg-white p-5 shadow-sm">
            <h4 className="mb-3 font-black">System layers</h4>
            <div className="space-y-3">
              {architecture.map((layer) => (
                <div key={layer.layer} className="grid grid-cols-[90px_1fr] gap-3 border-b border-line pb-3 text-sm last:border-0 last:pb-0">
                  <span className="font-black">{layer.layer}</span>
                  <span className="leading-6 text-slate-600">{layer.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function FileButton() {
  return (
    <button className="size-8 rounded border border-line text-slate-600">
      <Table2 className="mx-auto" size={15} />
    </button>
  );
}

function ActivityIcon() {
  return <CalendarClock size={18} className="text-blue-700" />;
}

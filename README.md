# Signalix

Signalix is an AI-powered company intelligence platform inspired by Bloomberg, Perplexity Finance, PitchBook, FinChat, and AlphaSense. The MVP combines free public data sources into one provider-agnostic research dashboard for public companies.

## MVP scope

- Executive company profile
- Financial statement trends and ratios
- Stock dashboard with price and moving average views
- AI news summary and sentiment surface
- SEC filing list prepared for future RAG chat
- Alternative data signals for patents, hiring, search interest, and macro context
- AI health score, investment thesis, risk detection, and Ask AI prompts
- FastAPI backend contract designed for free API adapters first and paid providers later

## Stack

- Frontend: Next.js, React, TypeScript, TailwindCSS, Recharts, TanStack Table
- Backend: Python, FastAPI, Pydantic
- Data roadmap: SQL, Redis, pgvector or FAISS
- Jobs roadmap: Celery or FastAPI background tasks
- AI roadmap: OpenAI, LangChain, LlamaIndex
- Deployment: Docker and GitHub Actions

## Free API adapter plan

| Module | Free provider |
| --- | --- |
| Company profile | Financial Modeling Prep |
| Financial statements | Financial Modeling Prep |
| Financial ratios | Financial Modeling Prep |
| Stock prices | Alpha Vantage |
| News | NewsAPI |
| SEC filings | SEC EDGAR |
| Analyst ratings | yfinance |
| Earnings calendar | Financial Modeling Prep |
| Dividends | yfinance or FMP |
| Macroeconomics | FRED |
| Patents | PatentsView |
| Hiring trends | Greenhouse and Lever |
| Search trends | pytrends |

## Local development

```bash
npm install
npm run dev
```

In another terminal:

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt
cd backend
uvicorn app.main:app --reload --port 8000
```

Copy `.env.example` to `.env` and add API keys as you wire live providers. The current backend returns deterministic demo data through the same response contract that live adapters should fill.

## API

```http
GET /api/companies/AAPL
```

Returns one normalized `CompanyIntelligence` payload containing profile, financials, ratios, market data, news, filings, and AI insight fields.

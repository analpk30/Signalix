from pydantic import BaseModel, Field, HttpUrl


class CompanyProfile(BaseModel):
    ticker: str
    name: str
    description: str
    ceo: str | None = None
    employees: int | None = None
    headquarters: str | None = None
    industry: str | None = None
    sector: str | None = None
    country: str | None = None
    ipo_date: str | None = None
    website: HttpUrl | None = None
    market_cap: float | None = None


class FinancialPoint(BaseModel):
    period: str
    revenue: float | None = None
    net_income: float | None = None
    free_cash_flow: float | None = None
    operating_income: float | None = None
    gross_profit: float | None = None
    eps: float | None = None


class RatioSet(BaseModel):
    pe_ratio: float | None = None
    pb_ratio: float | None = None
    roe: float | None = None
    roa: float | None = None
    debt_to_equity: float | None = None
    current_ratio: float | None = None
    quick_ratio: float | None = None
    dividend_yield: float | None = None


class MarketPoint(BaseModel):
    date: str
    open: float
    high: float
    low: float
    close: float
    volume: int
    moving_average: float | None = None
    rsi: float | None = None
    macd: float | None = None


class NewsArticle(BaseModel):
    headline: str
    summary: str
    publisher: str
    published_at: str
    url: str
    sentiment: str = Field(pattern="^(positive|negative|neutral)$")


class Filing(BaseModel):
    form: str
    filed_at: str
    title: str
    url: str


class AiInsight(BaseModel):
    executive_summary: str
    health_score: int = Field(ge=0, le=100)
    investment_thesis: str
    risks: list[str]
    sentiment_score: int = Field(ge=0, le=100)
    recommendation: str


class CompanyIntelligence(BaseModel):
    profile: CompanyProfile
    financials: list[FinancialPoint]
    ratios: RatioSet
    market: list[MarketPoint]
    news: list[NewsArticle]
    filings: list[Filing]
    ai: AiInsight

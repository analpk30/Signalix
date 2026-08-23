from app.models.company import (
    AiInsight,
    CompanyIntelligence,
    CompanyProfile,
    Filing,
    FinancialPoint,
    MarketPoint,
    NewsArticle,
    RatioSet,
)


def build_demo_company(ticker: str) -> CompanyIntelligence:
    normalized = ticker.upper()
    name = {
        "MSFT": "Microsoft Corporation",
        "NVDA": "Nvidia Corporation",
        "TSLA": "Tesla, Inc.",
        "AMZN": "Amazon.com, Inc.",
        "JPM": "JPMorgan Chase & Co.",
        "GOOGL": "Alphabet Inc.",
    }.get(normalized, "Apple Inc.")

    return CompanyIntelligence(
        profile=CompanyProfile(
            ticker=normalized,
            name=name,
            description=(
                f"{name} demo intelligence profile. Live adapters can hydrate this object "
                "from Financial Modeling Prep, Alpha Vantage, SEC EDGAR, NewsAPI, FRED, "
                "PatentsView, Greenhouse, Lever, yfinance, and pytrends."
            ),
            ceo="Tim Cook" if normalized == "AAPL" else None,
            employees=164000 if normalized == "AAPL" else None,
            headquarters="Cupertino, CA" if normalized == "AAPL" else None,
            industry="Consumer Electronics",
            sector="Technology",
            country="United States",
            ipo_date="1980-12-12" if normalized == "AAPL" else None,
            website="https://www.apple.com" if normalized == "AAPL" else None,
            market_cap=3_340_000_000_000,
        ),
        financials=[
            FinancialPoint(period="2020", revenue=274.5, net_income=57.4, free_cash_flow=73.4),
            FinancialPoint(period="2021", revenue=365.8, net_income=94.7, free_cash_flow=92.9),
            FinancialPoint(period="2022", revenue=394.3, net_income=99.8, free_cash_flow=111.4),
            FinancialPoint(period="2023", revenue=383.3, net_income=97.0, free_cash_flow=99.6),
            FinancialPoint(period="2024", revenue=391.0, net_income=93.7, free_cash_flow=108.8),
        ],
        ratios=RatioSet(
            pe_ratio=34.1,
            pb_ratio=51.2,
            roe=1.42,
            roa=0.294,
            debt_to_equity=1.53,
            current_ratio=0.95,
            quick_ratio=0.88,
            dividend_yield=0.0044,
        ),
        market=[
            MarketPoint(date="2026-08-09", open=221.8, high=227.4, low=219.9, close=226.2, volume=69000000, moving_average=216.0, rsi=61.4, macd=2.1),
            MarketPoint(date="2026-08-02", open=217.0, high=222.3, low=214.1, close=219.7, volume=74000000, moving_average=211.4, rsi=57.8, macd=1.6),
        ],
        news=[
            NewsArticle(
                headline="Services revenue expected to remain a margin anchor",
                summary="Analysts expect high-margin services to support earnings quality.",
                publisher="Market desk",
                published_at="2026-08-16T09:00:00Z",
                url="https://example.com/news/services",
                sentiment="positive",
            ),
            NewsArticle(
                headline="Regulators continue reviewing app marketplace policies",
                summary="Policy pressure remains a material but manageable risk factor.",
                publisher="Policy wire",
                published_at="2026-08-15T13:00:00Z",
                url="https://example.com/news/regulatory",
                sentiment="negative",
            ),
        ],
        filings=[
            Filing(form="10-Q", filed_at="2026-08-01", title="Quarterly report", url="https://www.sec.gov/"),
            Filing(form="10-K", filed_at="2025-11-01", title="Annual report", url="https://www.sec.gov/"),
        ],
        ai=AiInsight(
            executive_summary="Strong free cash flow, premium brand durability, and improving services mix support the company health profile.",
            health_score=91,
            investment_thesis="Long-term quality compounder with ecosystem strength and large shareholder returns.",
            risks=["Premium valuation", "Regulatory scrutiny", "China exposure", "Product cycle execution"],
            sentiment_score=78,
            recommendation="Long-term Buy",
        ),
    )

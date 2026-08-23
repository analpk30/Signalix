from abc import ABC, abstractmethod

from app.models.company import (
    CompanyProfile,
    Filing,
    FinancialPoint,
    MarketPoint,
    NewsArticle,
    RatioSet,
)


class CompanyProfileProvider(ABC):
    @abstractmethod
    async def get_profile(self, ticker: str) -> CompanyProfile:
        raise NotImplementedError


class FinancialProvider(ABC):
    @abstractmethod
    async def get_financials(self, ticker: str) -> list[FinancialPoint]:
        raise NotImplementedError

    @abstractmethod
    async def get_ratios(self, ticker: str) -> RatioSet:
        raise NotImplementedError


class MarketDataProvider(ABC):
    @abstractmethod
    async def get_market_history(self, ticker: str) -> list[MarketPoint]:
        raise NotImplementedError


class NewsProvider(ABC):
    @abstractmethod
    async def get_news(self, ticker: str) -> list[NewsArticle]:
        raise NotImplementedError


class FilingProvider(ABC):
    @abstractmethod
    async def get_filings(self, ticker: str) -> list[Filing]:
        raise NotImplementedError

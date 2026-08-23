from app.models.company import CompanyIntelligence
from app.services.demo import build_demo_company


class CompanyIntelligenceService:
    """Coordinates provider adapters and AI enrichment for one company payload."""

    async def get_company(self, ticker: str) -> CompanyIntelligence:
        # MVP fallback: return deterministic demo data when provider keys are absent.
        # Live adapters should hydrate the same Pydantic contract.
        return build_demo_company(ticker)


company_intelligence_service = CompanyIntelligenceService()

from app.services.orchestrator import company_intelligence_service


async def refresh_company_cache(ticker: str) -> None:
    """Placeholder for Celery or FastAPI background refresh orchestration."""
    await company_intelligence_service.get_company(ticker)

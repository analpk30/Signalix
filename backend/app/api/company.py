from fastapi import APIRouter, HTTPException

from app.models.company import CompanyIntelligence
from app.services.orchestrator import company_intelligence_service

router = APIRouter(prefix="/companies", tags=["companies"])


@router.get("/{ticker}", response_model=CompanyIntelligence)
async def get_company_intelligence(ticker: str) -> CompanyIntelligence:
    if not ticker.isalnum() or len(ticker) > 10:
        raise HTTPException(
            status_code=400, detail="Ticker must be 1-10 alphanumeric characters."
        )

    return await company_intelligence_service.get_company(ticker.upper())

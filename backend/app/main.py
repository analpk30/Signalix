from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.company import router as company_router
from app.core.config import settings

app = FastAPI(
    title="Signalix API",
    description="Provider-agnostic company intelligence API powered by free data sources.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health", tags=["system"])
async def health() -> dict[str, str]:
    return {"status": "ok", "service": "signalix-api"}


app.include_router(company_router, prefix="/api")

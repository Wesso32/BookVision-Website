"""Create and configure the FastAPI application and its public routes."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import books, categories, recognition, uploads

app = FastAPI(
    title="BookVision API",
    description="BookVision API with database-backed books and recognition history.",
    version="0.2.0",
)


@app.get("/")
def root():
    return {"message": "BookVision backend is running"}


@app.get("/health")
def health():
    return {"status": "ok"}


app.include_router(books.router, prefix="/api/books", tags=["Books"])
app.include_router(categories.router, prefix="/api/categories", tags=["Categories"])
app.include_router(uploads.router, prefix="/api/uploads", tags=["Uploads"])
app.include_router(recognition.router, prefix="/api/recognition", tags=["Recognition"])

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

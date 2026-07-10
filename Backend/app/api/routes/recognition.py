from fastapi import APIRouter, File, HTTPException, UploadFile

router = APIRouter()

ALLOWED_TYPES = {"image/png", "image/jpeg", "image/jpg", "image/webp"}


@router.post("/book-cover")
async def recognize_book_cover(file: UploadFile = File(...)):
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(status_code=415, detail="Unsupported file type")

    return {
        "bookId": "sample-001",
        "title": "Atomic Habits",
        "author": "James Clear",
        "publisher": "Avery",
        "category": "Self Development",
        "confidence": "96%",
        "extractedText": "Atomic Habits James Clear Avery",
        "matchSource": "Simulated Week 3 recognition result",
        "fileName": file.filename,
        "alternativeMatches": [
            {
                "bookId": "sample-005",
                "title": "Deep Work",
                "author": "Cal Newport",
                "confidence": "89%",
                "reason": "Similar self-development category",
            }
        ],
    }
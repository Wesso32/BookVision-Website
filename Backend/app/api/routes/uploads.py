"""Validate uploaded book-cover files before later processing."""

from fastapi import APIRouter, File, HTTPException, UploadFile

router = APIRouter()

ALLOWED_TYPES = {"image/png", "image/jpeg", "image/jpg", "image/webp"}
MAX_FILE_SIZE = 5 * 1024 * 1024


@router.post("/book-cover")
async def upload_book_cover(file: UploadFile = File(...)):
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(status_code=415, detail="Unsupported file type")

    content = await file.read()

    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(status_code=413, detail="File is too large")

    return {
        "fileName": file.filename,
        "contentType": file.content_type,
        "size": len(content),
        "accepted": True,
    }

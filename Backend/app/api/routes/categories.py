"""Create, list, and delete book categories."""

from fastapi import APIRouter, Depends, HTTPException, Response, status
from sqlalchemy import func, select, update
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models import Book, Category
from app.schemas import CategoryCreate, CategoryResponse


router = APIRouter()


@router.get("/", response_model=list[CategoryResponse])
def get_categories(db: Session = Depends(get_db)):
    statement = select(Category).order_by(Category.name)

    return db.scalars(statement).all()


@router.post(
    "/",
    response_model=CategoryResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_category(
    payload: CategoryCreate,
    db: Session = Depends(get_db),
):
    existing_category = db.scalar(
        select(Category).where(
            func.lower(Category.name) == payload.name.lower()
        )
    )

    if existing_category is not None:
        raise HTTPException(
            status_code=409,
            detail="Category already exists",
        )

    category = Category(name=payload.name)
    db.add(category)

    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="Category already exists",
        )

    db.refresh(category)

    return category


@router.delete(
    "/{category_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_category(
    category_id: int,
    db: Session = Depends(get_db),
):
    category = db.get(Category, category_id)

    if category is None:
        raise HTTPException(
            status_code=404,
            detail="Category not found",
        )

    db.execute(
        update(Book)
        .where(Book.category_id == category_id)
        .values(
            category_id=None,
            category=None,
        )
    )

    db.delete(category)
    db.commit()

    return Response(status_code=status.HTTP_204_NO_CONTENT)
"""Provide an isolated in-memory database and shared pytest fixtures."""

import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.db.base import Base
from app.db.session import get_db
from app.main import app
from app.models import Book


test_engine = create_engine(
    "sqlite://",
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)

TestingSessionLocal = sessionmaker(
    bind=test_engine,
    autoflush=False,
    autocommit=False,
)


def override_get_db():
    db = TestingSessionLocal()

    try:
        yield db
    finally:
        db.close()


app.dependency_overrides[get_db] = override_get_db


@pytest.fixture(autouse=True)
def reset_test_database():
    Base.metadata.create_all(bind=test_engine)

    db = TestingSessionLocal()

    db.add_all(
        [
            Book(
                id="sample-001",
                title="Atomic Habits",
                author="James Clear",
                category="Self Development",
                publisher="Avery",
            ),
            Book(
                id="sample-005",
                title="Deep Work",
                author="Cal Newport",
                category="Self Development",
                publisher="Grand Central Publishing",
            ),
        ]
    )

    db.commit()
    db.close()

    yield

    Base.metadata.drop_all(bind=test_engine)


@pytest.fixture
def test_db():
    db = TestingSessionLocal()

    try:
        yield db
    finally:
        db.close()

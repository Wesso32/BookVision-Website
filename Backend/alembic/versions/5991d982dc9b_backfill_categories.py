"""backfill categories

Revision ID: 5991d982dc9b
Revises: cdf7c2c7e8b6
Create Date: 2026-07-23 21:35:18.278591

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '5991d982dc9b'
down_revision: Union[str, Sequence[str], None] = 'cdf7c2c7e8b6'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Copy existing category names and connect books to them."""
    op.execute(
        """
        INSERT INTO categories (name)
        SELECT DISTINCT TRIM(category)
        FROM books
        WHERE category IS NOT NULL
          AND TRIM(category) <> ''
        ON CONFLICT (name) DO NOTHING
        """
    )

    op.execute(
        """
        UPDATE books
        SET category_id = categories.id
        FROM categories
        WHERE TRIM(books.category) = categories.name
        """
    )


def downgrade() -> None:
    """Remove the category connections without deleting names."""
    op.execute(
        """
        UPDATE books
        SET category_id = NULL
        """
    )
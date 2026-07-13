"""Test the inexpensive CLIP similarity helper without loading the model."""

import pytest
import torch

from app.services.clip_similarity import cosine_similarity


def test_cosine_similarity_for_normalized_embeddings():
    horizontal = torch.tensor([[1.0, 0.0]])
    same_direction = torch.tensor([[1.0, 0.0]])
    vertical = torch.tensor([[0.0, 1.0]])

    assert cosine_similarity(
        horizontal,
        same_direction,
    ) == pytest.approx(1.0)
    assert cosine_similarity(
        horizontal,
        vertical,
    ) == pytest.approx(0.0)

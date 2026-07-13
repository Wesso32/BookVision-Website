"""Compare Week 5 fixture images with pretrained CLIP embeddings."""

from __future__ import annotations

import json
from pathlib import Path
import sys
from time import perf_counter

from app.services.clip_similarity import (
    MODEL_NAME,
    cosine_similarity,
    get_clip_components,
    image_embedding,
)
from app.services.image_processing import decode_image


COVERS_DIRECTORY = (
    Path(__file__).resolve().parents[2]
    / "tests"
    / "fixtures"
    / "covers"
)
MANIFEST_PATH = COVERS_DIRECTORY / "manifest.json"


def _load_image(file_name: str):
    image_path = COVERS_DIRECTORY / file_name
    if not image_path.is_file():
        raise FileNotFoundError(f"Fixture does not exist: {image_path}")
    return decode_image(image_path.read_bytes())


def _rank(
    query_embedding,
    candidate_embeddings: dict[str, object],
) -> list[tuple[str, float]]:
    results = [
        (
            file_name,
            cosine_similarity(query_embedding, candidate_embedding),
        )
        for file_name, candidate_embedding in candidate_embeddings.items()
    ]
    return sorted(results, key=lambda item: (-item[1], item[0]))


def run_experiment() -> None:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")

    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    known_entries = [
        entry
        for entry in manifest
        if entry["expectedResult"] == "match"
    ]
    non_book_entries = [
        entry
        for entry in manifest
        if entry["expectedResult"] == "no_match"
    ]

    if not known_entries:
        raise RuntimeError("The manifest has no known-cover fixtures")

    get_clip_components.cache_clear()
    first_file = known_entries[0]["file"]
    first_image = _load_image(first_file)

    started = perf_counter()
    first_embedding = image_embedding(first_image)
    cold_seconds = perf_counter() - started

    started = perf_counter()
    image_embedding(first_image)
    warm_seconds = perf_counter() - started

    candidate_embeddings = {first_file: first_embedding}
    for entry in known_entries[1:]:
        file_name = entry["file"]
        candidate_embeddings[file_name] = image_embedding(
            _load_image(file_name)
        )

    device = str(next(get_clip_components()[0].parameters()).device)
    print(f"Model: {MODEL_NAME}")
    print(f"Device: {device}")
    print(f"Cold embedding: {cold_seconds:.2f}s")
    print(f"Warm embedding: {warm_seconds:.2f}s")
    print("Known-cover rankings:")

    correct_first = 0
    for entry in known_entries:
        file_name = entry["file"]
        ranking = _rank(
            candidate_embeddings[file_name],
            candidate_embeddings,
        )
        if ranking[0][0] == file_name:
            correct_first += 1
        ranking_text = ", ".join(
            f"{name}={score:.4f}" for name, score in ranking
        )
        print(f"- {file_name}: {ranking_text}")

    print(
        "Known covers ranked themselves first: "
        f"{correct_first}/{len(known_entries)}"
    )
    print("Non-book comparisons:")

    for entry in non_book_entries:
        file_name = entry["file"]
        ranking = _rank(
            image_embedding(_load_image(file_name)),
            candidate_embeddings,
        )
        ranking_text = ", ".join(
            f"{name}={score:.4f}" for name, score in ranking
        )
        print(f"- {file_name}: {ranking_text}")


if __name__ == "__main__":
    run_experiment()

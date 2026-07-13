"""Extract Arabic and English text from normalized cover images."""

from dataclasses import dataclass
from functools import lru_cache

import numpy as np
from PIL import Image


@dataclass(frozen=True)
class OCRFragment:
    text: str
    confidence: float


@dataclass(frozen=True)
class OCRResult:
    text: str
    fragments: list[OCRFragment]


@lru_cache(maxsize=1)
def get_reader():
    # Keep the heavy dependency lazy so API startup and mocked tests stay fast.
    import easyocr
    import torch

    return easyocr.Reader(
        ["ar", "en"],
        gpu=torch.cuda.is_available(),
    )


def extract_text(image: Image.Image) -> OCRResult:
    raw_results = get_reader().readtext(
        np.asarray(image),
        detail=1,
    )
    fragments = [
        OCRFragment(text=text.strip(), confidence=float(confidence))
        for _box, text, confidence in raw_results
        if text.strip() and confidence >= 0.20
    ]
    return OCRResult(
        text=" ".join(fragment.text for fragment in fragments),
        fragments=fragments,
    )

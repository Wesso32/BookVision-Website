"""Provide lazy CLIP image embeddings for optional cover comparisons."""

from functools import lru_cache

from PIL import Image


MODEL_NAME = "openai/clip-vit-base-patch32"


@lru_cache(maxsize=1)
def get_clip_components():
    import torch
    from transformers import AutoProcessor, CLIPModel

    device = torch.device(
        "cuda" if torch.cuda.is_available() else "cpu"
    )
    model = CLIPModel.from_pretrained(MODEL_NAME).to(device)
    processor = AutoProcessor.from_pretrained(MODEL_NAME)
    model.eval()
    return model, processor, torch


def image_embedding(image: Image.Image):
    model, processor, torch = get_clip_components()
    inputs = processor(images=image, return_tensors="pt")
    device = next(model.parameters()).device
    inputs = {
        name: value.to(device)
        for name, value in inputs.items()
    }

    with torch.no_grad():
        features = model.get_image_features(**inputs)

    # Transformers 5 returns a structured output, while older releases
    # returned the projected tensor directly.
    if hasattr(features, "pooler_output"):
        features = features.pooler_output

    return features / features.norm(dim=-1, keepdim=True)


def cosine_similarity(left_embedding, right_embedding) -> float:
    return float((left_embedding @ right_embedding.T).item())

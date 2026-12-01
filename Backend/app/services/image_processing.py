from io import BytesIO

from PIL import Image, ImageOps, UnidentifiedImageError


MAX_IMAGE_DIMENSION = 1600
MIN_OCR_LONG_EDGE = 1000
MAX_UPSCALE_FACTOR = 4.0


def _resize_for_ocr(image: Image.Image) -> Image.Image:
    width, height = image.size
    longest_edge = max(width, height)

    if longest_edge > MAX_IMAGE_DIMENSION:
        scale = MAX_IMAGE_DIMENSION / longest_edge
    elif longest_edge < MIN_OCR_LONG_EDGE:
        scale = min(
            MIN_OCR_LONG_EDGE / longest_edge,
            MAX_UPSCALE_FACTOR,
        )
    else:
        return image

    new_size = (
        max(1, round(width * scale)),
        max(1, round(height * scale)),
    )

    return image.resize(
        new_size,
        Image.Resampling.LANCZOS,
    )


def decode_image(content: bytes) -> Image.Image:
    try:
        with Image.open(BytesIO(content)) as source:
            source.verify()

        with Image.open(BytesIO(content)) as source:
            image = ImageOps.exif_transpose(source).convert("RGB")
            image = _resize_for_ocr(image)
            return image.copy()
    except (UnidentifiedImageError, OSError, ValueError) as exc:
        raise ValueError("Uploaded file is not a valid image") from exc
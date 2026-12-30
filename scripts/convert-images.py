from pathlib import Path
from PIL import Image
from pillow_heif import register_heif_opener

register_heif_opener()

SOURCE_DIR = Path("original-images")
OUTPUT_DIR = Path("public/images")

SUPPORTED_FORMATS = {
    ".heic",
    ".heif",
    ".jpg",
    ".jpeg",
    ".png",
    ".webp",
}

MAX_SIZE = (1600, 1600)

for source in SOURCE_DIR.rglob("*"):
    if source.suffix.lower() not in SUPPORTED_FORMATS:
        continue

    relative_path = source.relative_to(SOURCE_DIR)
    output_path = (OUTPUT_DIR / relative_path).with_suffix(".webp")

    output_path.parent.mkdir(parents=True, exist_ok=True)

    with Image.open(source) as image:
        if image.mode not in ("RGB", "RGBA"):
            image = image.convert(
                "RGBA" if "A" in image.getbands() else "RGB"
            )

        # 縦横比を維持して最大1600pxにリサイズ
        image.thumbnail(MAX_SIZE, Image.Resampling.LANCZOS)

        image.save(output_path, "WEBP", quality=85)

    print(f"変換完了: {output_path}")
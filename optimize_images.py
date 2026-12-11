#!/usr/bin/env python3
"""
Automated Image Optimization Pipeline for Memories Photo Studio.

Generates two WebP variants for every original photograph while preserving
aspect ratios, EXIF orientation, ICC color profiles, and transparency:
  - Thumbnail: max 900x900 px, WebP quality 84 -> public/gallery/thumbs/
  - Full-display: max 2000x2000 px, WebP quality 89 -> public/gallery/full/

Also builds a JSON photo manifest (dimensions, paths, category, album, alt text).
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
from pathlib import Path
from typing import Any

from PIL import Image, ImageOps

# Allow decoding ultra-high-resolution studio photographs (e.g., 130+ MP) safely.
Image.MAX_IMAGE_PIXELS = None

SUPPORTED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".tif", ".tiff"}
GALLERY_CATEGORIES = ("Wedding", "Pre-wedding", "Baby Shower")

THUMB_MAX_SIZE = (900, 900)
THUMB_QUALITY = 84

FULL_MAX_SIZE = (2000, 2000)
FULL_QUALITY = 89


def format_bytes(num_bytes: int) -> str:
    """Return human-readable file size."""
    value = float(num_bytes)
    for unit in ("B", "KB", "MB", "GB"):
        if value < 1024.0 or unit == "GB":
            return f"{value:.2f} {unit}"
        value /= 1024.0
    return f"{num_bytes} B"


def build_alt_text(category: str, album: str, filename: str) -> str:
    """Create a descriptive alt string from category, album, and filename."""
    stem = Path(filename).stem
    clean_stem = re.sub(r"[_\-]+", " ", stem).strip()
    clean_album = re.sub(r"[_\-]+", " ", album).strip()
    if clean_album:
        return f"{category} photography - {clean_album} ({clean_stem}) by Memories Photo Studio"
    return f"{category} photography ({clean_stem}) by Memories Photo Studio"


def resolve_source_root(project_root: Path, explicit_source: str | None) -> Path:
    """Resolve whether originals currently live in originals/ or public/."""
    if explicit_source:
        return (project_root / explicit_source).resolve()

    originals_dir = project_root / "originals"
    if originals_dir.is_dir() and any((originals_dir / cat).is_dir() for cat in GALLERY_CATEGORIES):
        return originals_dir
    return project_root / "public"


def discover_images(source_root: Path, categories: tuple[str, ...]) -> list[tuple[str, Path]]:
    """Recursively find supported images inside the category subdirectories."""
    found: list[tuple[str, Path]] = []
    for category in categories:
        cat_dir = source_root / category
        if not cat_dir.is_dir():
            continue
        for root, _dirs, files in os.walk(cat_dir):
            for fname in sorted(files):
                if fname.startswith("._"):
                    # Skip macOS AppleDouble resource-fork metadata files.
                    continue
                ext = Path(fname).suffix.lower()
                if ext in SUPPORTED_EXTENSIONS:
                    found.append((category, Path(root) / fname))
    return found


def prepare_image_mode(img: Image.Image) -> Image.Image:
    """Correct EXIF orientation and convert to an RGB/RGBA mode suitable for WebP."""
    img = ImageOps.exif_transpose(img)
    has_alpha = (
        img.mode in ("RGBA", "LA")
        or (img.mode == "P" and "transparency" in img.info)
    )
    target_mode = "RGBA" if has_alpha else "RGB"
    if img.mode != target_mode:
        img = img.convert(target_mode)
    return img


def save_webp_variant(
    img: Image.Image,
    dest_path: Path,
    max_size: tuple[int, int],
    quality: int,
    icc_profile: bytes | None,
) -> tuple[int, int]:
    """Resize down (never upscale) preserving aspect ratio and save as WebP."""
    dest_path.parent.mkdir(parents=True, exist_ok=True)
    work = img.copy()
    work.thumbnail(max_size, Image.Resampling.LANCZOS)

    save_kwargs: dict[str, Any] = {
        "format": "WEBP",
        "quality": quality,
        "method": 4,
    }
    if icc_profile:
        save_kwargs["icc_profile"] = icc_profile

    work.save(dest_path, **save_kwargs)
    return work.size


def needs_regeneration(src: Path, thumb_out: Path, full_out: Path, incremental: bool) -> bool:
    """Check whether output files are missing or older than the source file."""
    if not incremental:
        return True
    if not (thumb_out.is_file() and full_out.is_file()):
        return True
    src_mtime = src.stat().st_mtime
    return thumb_out.stat().st_mtime < src_mtime or full_out.stat().st_mtime < src_mtime


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Optimize Memories Photo Studio photographs into WebP thumbs and full-display variants."
    )
    parser.add_argument(
        "--source",
        default=None,
        help="Source directory containing category folders (auto-detects originals/ or public/).",
    )
    parser.add_argument(
        "--output",
        default="public/gallery",
        help="Destination base directory for thumbs/ and full/ (default: public/gallery).",
    )
    parser.add_argument(
        "--manifest",
        default="src/data/photoManifest.json",
        help="Path to write generated photo manifest JSON (default: src/data/photoManifest.json).",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Scan and report files without writing optimized WebP files or manifest.",
    )
    parser.add_argument(
        "--no-incremental",
        action="store_true",
        help="Force regeneration of all images even if up-to-date WebP outputs exist.",
    )
    args = parser.parse_args()

    project_root = Path(__file__).resolve().parent
    source_root = resolve_source_root(project_root, args.source)
    output_root = (project_root / args.output).resolve()
    thumbs_root = output_root / "thumbs"
    full_root = output_root / "full"
    manifest_path = (project_root / args.manifest).resolve()
    incremental = not args.no_incremental

    if not source_root.is_dir():
        print(f"Error: Source directory does not exist: {source_root}", file=sys.stderr)
        return 1

    images = discover_images(source_root, GALLERY_CATEGORIES)
    total_discovered = len(images)
    converted = 0
    skipped = 0
    failed: list[tuple[Path, str]] = []
    original_total_bytes = 0
    optimized_total_bytes = 0
    manifest_entries: list[dict[str, Any]] = []

    print(f"Source directory : {source_root}")
    print(f"Output directory : {output_root}")
    print(f"Mode             : {'DRY RUN' if args.dry_run else ('INCREMENTAL' if incremental else 'FORCE REBUILD')}")
    print(f"Images found     : {total_discovered}")

    for category, src_path in images:
        rel_path = src_path.relative_to(source_root)
        rel_webp = rel_path.with_suffix(".webp")
        thumb_out = thumbs_root / rel_webp
        full_out = full_root / rel_webp

        src_size = src_path.stat().st_size
        original_total_bytes += src_size

        album_parts = rel_path.parts[1:-1]
        album = "/".join(album_parts) if album_parts else category
        rel_url_posix = rel_webp.as_posix()

        should_process = needs_regeneration(src_path, thumb_out, full_out, incremental)

        if args.dry_run:
            if should_process:
                converted += 1
            else:
                skipped += 1
                optimized_total_bytes += thumb_out.stat().st_size + full_out.stat().st_size
            continue

        try:
            if should_process:
                with Image.open(src_path) as raw_im:
                    icc_profile = raw_im.info.get("icc_profile")
                    prepared = prepare_image_mode(raw_im)
                    thumb_w, thumb_h = save_webp_variant(
                        prepared, thumb_out, THUMB_MAX_SIZE, THUMB_QUALITY, icc_profile
                    )
                    full_w, full_h = save_webp_variant(
                        prepared, full_out, FULL_MAX_SIZE, FULL_QUALITY, icc_profile
                    )
                converted += 1
            else:
                with Image.open(thumb_out) as t_im:
                    thumb_w, thumb_h = t_im.size
                with Image.open(full_out) as f_im:
                    full_w, full_h = f_im.size
                skipped += 1

            optimized_total_bytes += thumb_out.stat().st_size + full_out.stat().st_size
            manifest_entries.append(
                {
                    "originalRelPath": "/" + rel_path.as_posix(),
                    "thumbPath": f"/gallery/thumbs/{rel_url_posix}",
                    "fullPath": f"/gallery/full/{rel_url_posix}",
                    "thumbWidth": thumb_w,
                    "thumbHeight": thumb_h,
                    "fullWidth": full_w,
                    "fullHeight": full_h,
                    "category": category,
                    "album": album,
                    "alt": build_alt_text(category, album, src_path.name),
                }
            )
        except Exception as exc:
            failed.append((src_path, str(exc)))
            print(f"FAILED: {src_path} -> {exc}", file=sys.stderr)

    if not args.dry_run:
        manifest_path.parent.mkdir(parents=True, exist_ok=True)
        manifest_payload = {
            "sourceRoot": source_root.name,
            "totalImages": len(manifest_entries),
            "images": manifest_entries,
        }
        manifest_path.write_text(json.dumps(manifest_payload, indent=2), encoding="utf-8")

    savings_bytes = max(0, original_total_bytes - optimized_total_bytes)
    savings_pct = (savings_bytes / original_total_bytes * 100.0) if original_total_bytes else 0.0

    print("\n=== IMAGE OPTIMIZATION SUMMARY ===")
    print(f"Total images discovered : {total_discovered}")
    print(f"Converted               : {converted}")
    print(f"Skipped (up to date)    : {skipped}")
    print(f"Failed                  : {len(failed)}")
    print(f"Original total size     : {format_bytes(original_total_bytes)}")
    print(f"Optimized total size    : {format_bytes(optimized_total_bytes)}")
    print(f"Approximate savings     : {format_bytes(savings_bytes)} ({savings_pct:.1f}%)")
    print(f"Output directory        : {output_root}")
    if not args.dry_run:
        print(f"Manifest written        : {manifest_path}")

    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())

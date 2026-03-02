#!/usr/bin/env python3
"""
Convert PDF pages to images for the gallery
"""

from pdf2image import convert_from_path
from PIL import Image
import os

pdf_path = 'assets/menu.pdf'
images_dir = 'images'

# Convert PDF pages to images
print(f"Converting {pdf_path} to images...")
pages = convert_from_path(pdf_path, dpi=100)

print(f"Found {len(pages)} pages in the PDF")

# Save each page as an image
for i, page in enumerate(pages, 1):
    # Resize image to optimize for web (max width 1200px)
    max_width = 1200
    if page.width > max_width:
        ratio = max_width / page.width
        new_height = int(page.height * ratio)
        page = page.resize((max_width, new_height), Image.Resampling.LANCZOS)
    
    filename = f"{images_dir}/menu-page-{i}.jpg"
    page.save(filename, 'JPEG', quality=80, optimize=True)
    print(f"Saved: {filename}")

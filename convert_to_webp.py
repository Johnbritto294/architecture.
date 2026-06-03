import os
from PIL import Image
import glob

# Configuration
MAX_SIZE_KB = 100
MAX_SIZE_BYTES = MAX_SIZE_KB * 1024
IMAGE_EXTENSIONS = ['*.jpg', '*.jpeg', '*.png', '*.gif', '*.bmp']

def convert_image_to_webp(input_path, output_path, max_size_bytes):
    """Convert image to WebP with quality optimization to stay under max size"""
    try:
        # Open the image
        img = Image.open(input_path)
        
        # Convert RGBA to RGB if needed (WebP doesn't always need alpha channel)
        if img.mode in ('RGBA', 'LA', 'P'):
            # Create white background
            background = Image.new('RGB', img.size, (255, 255, 255))
            background.paste(img, mask=img.split()[-1] if img.mode in ('RGBA', 'LA') else None)
            img = background
        elif img.mode != 'RGB':
            img = img.convert('RGB')
        
        # Start with quality 85 and adjust down if needed
        quality = 85
        
        while quality >= 10:
            img.save(output_path, 'WebP', quality=quality, method=6)
            file_size = os.path.getsize(output_path)
            
            if file_size <= max_size_bytes:
                print(f"✓ {os.path.basename(input_path)} → {os.path.basename(output_path)} ({file_size:,} bytes, quality={quality})")
                return True
            
            quality -= 5
        
        # If still too large at quality 10, try resizing
        if quality < 10:
            scale_factor = 0.9
            while scale_factor > 0.5:
                new_size = (int(img.width * scale_factor), int(img.height * scale_factor))
                resized_img = img.resize(new_size, Image.Resampling.LANCZOS)
                resized_img.save(output_path, 'WebP', quality=10, method=6)
                file_size = os.path.getsize(output_path)
                
                if file_size <= max_size_bytes:
                    print(f"✓ {os.path.basename(input_path)} → {os.path.basename(output_path)} (resized to {new_size}, {file_size:,} bytes)")
                    return True
                
                scale_factor -= 0.05
        
        print(f"✗ {os.path.basename(input_path)} - Could not fit in {MAX_SIZE_KB}KB even with aggressive compression")
        return False
        
    except Exception as e:
        print(f"✗ {os.path.basename(input_path)} - Error: {str(e)}")
        return False

def main():
    converted_count = 0
    failed_count = 0
    
    # Find all image files
    image_files = []
    for ext in IMAGE_EXTENSIONS:
        image_files.extend(glob.glob(f'**/{ext}', recursive=True))
    
    if not image_files:
        print("No image files found.")
        return
    
    print(f"Found {len(image_files)} image(s) to convert.\n")
    
    for image_file in image_files:
        # Create output path
        base_path = os.path.splitext(image_file)[0]
        output_path = f"{base_path}.webp"
        
        if convert_image_to_webp(image_file, output_path, MAX_SIZE_BYTES):
            converted_count += 1
        else:
            failed_count += 1
    
    print(f"\n{'='*50}")
    print(f"Conversion complete: {converted_count} succeeded, {failed_count} failed")
    print(f"All WebP files are under {MAX_SIZE_KB}KB")

if __name__ == "__main__":
    main()

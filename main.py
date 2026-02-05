from p5 import *
import os
import random

# Parameters
CANVAS_WIDTH = 1920
CANVAS_HEIGHT = 1080
GRID_CELL_SIZE = 60  # Grid cell size in pixels (square cells) - images fit inside this
RANDOMNESS = 1  # 0 to 1: probability of placing an image in each cell (0=none, 1=all)
POSITION_OFFSET = 9  # Random offset from center of each grid cell in pixels
OUTLINE_ONLY = False  # True = draw square outlines only, False = draw images
BG_COLOR = (153, 218, 255) # Light Brown - Background
IMG_COLOR = (255, 194, 194, 255)   # Dark Brown - Tint for images (fully opaque)
OUTPUT_FILE = "output.png"

images = []

def setup():
    size(CANVAS_WIDTH, CANVAS_HEIGHT)
    
    # no_loop()
    
    # Load images
    image_files = [f for f in os.listdir('.') if f.endswith('.png') and f != OUTPUT_FILE]
    
    if not image_files:
        print("No PNG images found in the directory.")
        print("Please add some .png images to the directory and run again.")
        exit()
    else:
        print(f"Found {len(image_files)} images: {image_files}")
        for f in image_files:
            try:
                img = load_image(f)
                images.append(img)
            except Exception as e:
                print(f"Failed to load {f}: {e}")

def draw():
    background(*BG_COLOR[:3]) # p5 background usually takes 3 args or 1
    
    if not images:
        print("No images to draw.")
        return

    # Calculate grid dimensions
    cols = int(CANVAS_WIDTH / GRID_CELL_SIZE)
    rows = int(CANVAS_HEIGHT / GRID_CELL_SIZE)

    print("Generating background...")
    
    # Loop through all grid cells
    for i in range(cols):
        for j in range(rows):
            # Generate random number between 0 and 1
            if random.random() < RANDOMNESS:
                # Place an image in this cell
                
                # Calculate cell center position
                x = (i * GRID_CELL_SIZE) + (GRID_CELL_SIZE // 2)
                y = (j * GRID_CELL_SIZE) + (GRID_CELL_SIZE // 2)
                
                # Add random offset
                x += random.uniform(-POSITION_OFFSET, POSITION_OFFSET)
                y += random.uniform(-POSITION_OFFSET, POSITION_OFFSET)
                
                # Randomly select an image
                img = random.choice(images)
                
                # Make image smaller than grid cell to prevent overlap when rotated
                # Maximum size to fit rotated square: GRID_CELL_SIZE / sqrt(2) ≈ 0.707
                # Using 0.5 for extra safety margin
                img_size = int(GRID_CELL_SIZE * 0.7)
                
                # Draw
                push()
                translate(x, y)
                
                # Random rotation
                angle = random.uniform(0, 2 * 3.14159)  # Random angle in radians (0 to 2π)
                rotate(angle)
                
                if OUTLINE_ONLY:
                    # Draw image outline by drawing image twice
                    # First draw the image with the tint color
                    image_mode(CENTER)
                    tint(*IMG_COLOR)
                    image(img, 0 - img_size / 2, 0 - img_size / 2, img_size, img_size)
                    # Then draw it smaller with background color to create outline effect
                    outline_width = 4  # Outline thickness in pixels
                    tint(*BG_COLOR)
                    inner_size = img_size - (outline_width * 2)
                    image(img, 0 - inner_size / 2, 0 - inner_size / 2, inner_size, inner_size)
                else:
                    # Draw image normally
                    image_mode(CENTER)
                    fill(*IMG_COLOR)
                    image(img, 0 - img_size / 2, 0 - img_size / 2, img_size, img_size)
                
                pop()

    save_canvas(OUTPUT_FILE, canvas=None)
    print(f"Saved to {OUTPUT_FILE}")
    exit()

if __name__ == '__main__':
    run()
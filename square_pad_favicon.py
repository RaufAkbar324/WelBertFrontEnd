from PIL import Image
import os

def square_pad_favicon():
    out_path = 'public/favicon.png'
    
    img = Image.open(out_path)
    
    # Get the longest edge to create a perfect square
    longest_edge = max(img.width, img.height)
    
    # Create a new blank, transparent square image
    square_img = Image.new('RGBA', (longest_edge, longest_edge), (0, 0, 0, 0))
    
    # Calculate the position to paste the image perfectly in the center
    x_offset = (longest_edge - img.width) // 2
    y_offset = (longest_edge - img.height) // 2
    
    # Paste the original cropped image into the center of the square
    square_img.paste(img, (x_offset, y_offset))
    
    # Save the perfect square
    square_img.save(out_path)
    print(f"Successfully padded to a perfect {longest_edge}x{longest_edge} square!")

if __name__ == '__main__':
    square_pad_favicon()

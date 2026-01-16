
from PIL import Image, ImageDraw, ImageFont
import os
import random

def create_invoice_image(filename, company_name, order_id, items):
    # Canvas
    width, height = 800, 1000
    color = (255, 255, 255)
    img = Image.new('RGB', (width, height), color)
    draw = ImageDraw.Draw(img)
    
    # Try to load a font, fallback to default
    try:
        title_font = ImageFont.truetype("DejaVuSans-Bold.ttf", 40)
        header_font = ImageFont.truetype("DejaVuSans.ttf", 20)
        text_font = ImageFont.truetype("DejaVuSans.ttf", 16)
    except:
        title_font = ImageFont.load_default()
        header_font = ImageFont.load_default()
        text_font = ImageFont.load_default()
        
    # Header
    draw.text((50, 50), "INVOICE", font=title_font, fill=(0, 0, 0))
    draw.text((50, 110), f"From: {company_name}", font=header_font, fill=(50, 50, 50))
    draw.text((550, 50), f"Order #: {order_id}", font=header_font, fill=(0, 0, 0))
    draw.text((550, 80), "Date: 2023-10-27", font=text_font, fill=(0, 0, 0))
    
    # Divider
    draw.line((50, 180, 750, 180), fill=(0, 0, 0), width=2)
    
    # Table Header
    y = 220
    draw.text((50, y), "Item", font=header_font, fill=(0, 0, 0))
    draw.text((450, y), "Qty", font=header_font, fill=(0, 0, 0))
    draw.text((550, y), "Price", font=header_font, fill=(0, 0, 0))
    draw.text((650, y), "Total", font=header_font, fill=(0, 0, 0))
    
    y += 40
    draw.line((50, y-10, 750, y-10), fill=(200, 200, 200), width=1)
    
    total_amount = 0
    
    for item in items:
        name, qty, price = item
        line_total = qty * price
        total_amount += line_total
        
        draw.text((50, y), name, font=text_font, fill=(0, 0, 0))
        draw.text((450, y), str(qty), font=text_font, fill=(0, 0, 0))
        draw.text((550, y), f"${price:.2f}", font=text_font, fill=(0, 0, 0))
        draw.text((650, y), f"${line_total:.2f}", font=text_font, fill=(0, 0, 0))
        
        y += 30

    y += 20
    draw.line((50, y, 750, y), fill=(0, 0, 0), width=2)
    y += 20
    draw.text((550, y), f"TOTAL: ${total_amount:.2f}", font=header_font, fill=(0, 0, 0))
    
    # Save
    ensure_dir = os.path.dirname(filename)
    if not os.path.exists(ensure_dir):
        os.makedirs(ensure_dir)
    img.save(filename)
    print(f"Generated {filename}")

if __name__ == "__main__":
    base_path = "sample_invoices"
    
    samples = [
        ("invoice_001.png", "Tech Solutions Inc", "INV-1001", [("Laptop", 1, 1200.00), ("Mouse", 2, 25.00)]),
        ("invoice_002.png", "Plumbing Pros", "INV-2023", [("Service Call", 1, 150.00), ("Pipe Fitting", 4, 12.50)]),
        ("invoice_003.png", "Office Supplies Co", "INV-9988", [("Paper Ream", 10, 5.00), ("Stapler", 2, 15.00), ("Pens (Box)", 5, 8.00)])
    ]
    
    for filename, corp, oid, items in samples:
        create_invoice_image(os.path.join(base_path, filename), corp, oid, items)

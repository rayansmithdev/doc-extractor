
import random
from datetime import datetime
from .base import ExtractionProvider

class MockExtractionProvider(ExtractionProvider):
    def extract(self, file_path: str) -> dict:
        print(f"[MockProvider] Processing image at: {file_path}")
        
        companies = ["Acme Corp", "Globex Corporation", "Soylent Corp", "Initech", "Umbrella Corp"]
        products = ["Widget A", "Turbo Encabulator", "Flux Capacitor", "Self-Sealing Stem Bolt", "Hyperdrive Motif"]
        
        customer = random.choice(companies)
        order_num = f"INV-{random.randint(1000, 9999)}"
        
        items = []
        total_amt = 0.0
        
        num_items = random.randint(1, 5)
        for _ in range(num_items):
            qty = random.randint(1, 10)
            price = round(random.uniform(10.0, 500.0), 2)
            line_total = round(qty * price, 2)
            
            items.append({
                "product_name": random.choice(products),
                "quantity": qty,
                "unit_price": price,
                "line_total": line_total
            })
            total_amt += line_total
            
        total_amt = round(total_amt, 2)
        
        return {
            "order_number": order_num,
            "order_date": datetime.now().strftime("%Y-%m-%d"),
            "customer_name": customer,
            "total_amount": total_amt,
            "line_items": items,
            "confidence_score": round(random.uniform(0.85, 0.99), 2),
            "provider": "mock"
        }

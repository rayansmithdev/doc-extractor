
import os
import google.generativeai as genai
import PIL.Image
import json
from .base import ExtractionProvider

class GeminiExtractionProvider(ExtractionProvider):
    def __init__(self):
        api_key = os.environ.get("GOOGLE_API_KEY")
        if not api_key:
            raise ValueError("GOOGLE_API_KEY not found in environment")
        genai.configure(api_key=api_key)
        self.model = genai.GenerativeModel('gemini-1.5-flash')

    def extract(self, file_path: str) -> dict:
        print(f"[GeminiProvider] Processing image at: {file_path}")
        
        img = PIL.Image.open(file_path)
        
        prompt = """
        Extract the following information from this invoice image and return ONLY a valid JSON object:
        {
            "order_number": "string",
            "order_date": "YYYY-MM-DD",
            "customer_name": "string",
            "total_amount": float,
            "line_items": [
                {
                    "product_name": "string",
                    "quantity": int,
                    "unit_price": float,
                    "line_total": float
                }
            ]
        }
        If a field is missing, use null. ensure numeric values are numbers, not strings.
        """
        
        response = self.model.generate_content([prompt, img])
        
        try:
            # Clean possible markdown formatting
            text = response.text.replace('```json', '').replace('```', '').strip()
            data = json.loads(text)
            data['provider'] = 'gemini'
            return data
        except Exception as e:
            print(f"Gemini Extraction Error: {e}")
            print(f"Raw Response: {response.text}")
            raise ValueError("Failed to parse Gemini response")

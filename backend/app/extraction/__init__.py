
import os
from .base import ExtractionProvider
from .mock import MockExtractionProvider
from .gemini import GeminiExtractionProvider

def get_extraction_provider() -> ExtractionProvider:
    """
    Factory that returns the appropriate extraction provider.
    Checks for GOOGLE_API_KEY env var.
    """
    api_key = os.environ.get("GOOGLE_API_KEY")
    
    if api_key:
        try:
            return GeminiExtractionProvider()
        except Exception as e:
            print(f"Failed to initialize Gemini Provider: {e}. Falling back to Mock.")
            return MockExtractionProvider()
    else:
        print("GOOGLE_API_KEY not set. Using Mock Provider.")
        return MockExtractionProvider()

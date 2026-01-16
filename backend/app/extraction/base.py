
from abc import ABC, abstractmethod

class ExtractionProvider(ABC):
    @abstractmethod
    def extract(self, file_path: str) -> dict:
        """
        Extracts structured data from the given document file path.
        Returns a dictionary matching the InvoiceData structure.
        """
        pass


from app.invoice_repository import InvoiceRepository
from app.extraction import get_extraction_provider

class InvoiceService:
    def __init__(self):
        self.repo = InvoiceRepository()
        # We get the provider dynamically per request or once per service init? 
        # Better per request or lazily if we want to support runtime env changes (unlikely)
        # But factory decides based on env which is process level.
        self.extractor = get_extraction_provider()

    def process_document(self, file_path: str) -> dict:
        """
        Uploads and extracts info from a document.
        """
        return self.extractor.extract(file_path)

    def get_all_invoices(self):
        invoices = self.repo.get_all()
        return [inv.to_dict() for inv in invoices]

    def create_invoice(self, data: dict):
        header = self.repo.create(data)
        return header.to_dict()

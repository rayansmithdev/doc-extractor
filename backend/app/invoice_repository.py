
from app import db
from app.models import SalesOrderHeader, SalesOrderDetail
from datetime import datetime

class InvoiceRepository:
    def get_all(self):
        return SalesOrderHeader.query.order_by(SalesOrderHeader.order_date.desc()).all()

    def get_by_id(self, invoice_id):
        return SalesOrderHeader.query.get(invoice_id)

    def create(self, data):
        """
        Creates a new invoice (Header + Details) from a dictionary.
        """
        try:
            # Create Header
            header = SalesOrderHeader(
                order_number=data.get('order_number'),
                customer_name=data.get('customer_name'),
                total_amount=data.get('total_amount'),
                order_date=datetime.now(), # In production, might parse from data['order_date']
                status='Verified'
            )
            db.session.add(header)
            db.session.flush() # To get the ID
            
            # Create Details
            for item in data.get('line_items', []):
                detail = SalesOrderDetail(
                    header_id=header.id,
                    product_name=item.get('product_name'),
                    quantity=item.get('quantity'),
                    unit_price=item.get('unit_price'),
                    line_total=item.get('line_total')
                )
                db.session.add(detail)
                
            db.session.commit()
            return header
            
        except Exception as e:
            db.session.rollback()
            raise e

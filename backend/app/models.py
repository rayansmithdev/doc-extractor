
from datetime import datetime
from app import db

class SalesOrderHeader(db.Model):
    __tablename__ = 'sales_order_header'
    
    id = db.Column(db.Integer, primary_key=True)
    order_number = db.Column(db.String(50), nullable=True) # Extracted Order ID
    order_date = db.Column(db.DateTime, default=datetime.utcnow)
    customer_name = db.Column(db.String(100), nullable=True)
    total_amount = db.Column(db.Float, nullable=True)
    status = db.Column(db.String(20), default='Processed') # Processed, Verified
    
    # Relationship to details
    details = db.relationship('SalesOrderDetail', backref='header', lazy=True, cascade="all, delete-orphan")
    
    def to_dict(self):
        return {
            'id': self.id,
            'order_number': self.order_number,
            'order_date': self.order_date.isoformat() if self.order_date else None,
            'customer_name': self.customer_name,
            'total_amount': self.total_amount,
            'status': self.status,
            'details': [detail.to_dict() for detail in self.details]
        }

class SalesOrderDetail(db.Model):
    __tablename__ = 'sales_order_detail'
    
    id = db.Column(db.Integer, primary_key=True)
    header_id = db.Column(db.Integer, db.ForeignKey('sales_order_header.id'), nullable=False)
    product_name = db.Column(db.String(100), nullable=True)
    quantity = db.Column(db.Integer, nullable=True)
    unit_price = db.Column(db.Float, nullable=True)
    line_total = db.Column(db.Float, nullable=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'product_name': self.product_name,
            'quantity': self.quantity,
            'unit_price': self.unit_price,
            'line_total': self.line_total
        }

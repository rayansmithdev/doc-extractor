
from flask import Blueprint
from app.invoice_controller import InvoiceController

api = Blueprint('api', __name__)
controller = InvoiceController()

@api.route('/upload', methods=['POST'])
def upload_file():
    return controller.upload()

@api.route('/invoices', methods=['GET'])
def get_invoices():
    return controller.list_invoices()

@api.route('/invoices', methods=['POST'])
def save_invoice():
    return controller.create_invoice()

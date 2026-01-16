
import os
from flask import request, jsonify, current_app
from werkzeug.utils import secure_filename
from app.invoice_service import InvoiceService

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'pdf'}

def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

class InvoiceController:
    def __init__(self):
        self.service = InvoiceService()

    def upload(self):
        if 'file' not in request.files:
            return jsonify({'error': 'No file part'}), 400
        file = request.files['file']
        if file.filename == '':
            return jsonify({'error': 'No selected file'}), 400
            
        if file and allowed_file(file.filename):
            filename = secure_filename(file.filename)
            upload_path = os.path.join(current_app.config['UPLOAD_FOLDER'], filename)
            
            os.makedirs(current_app.config['UPLOAD_FOLDER'], exist_ok=True)
            file.save(upload_path)
            
            try:
                data = self.service.process_document(upload_path)
                return jsonify({
                    'message': 'Extraction successful',
                    'data': data,
                    'filename': filename
                })
            except Exception as e:
                return jsonify({'error': str(e)}), 500
                
        return jsonify({'error': 'File type not allowed'}), 400

    def list_invoices(self):
        try:
            invoices = self.service.get_all_invoices()
            return jsonify(invoices)
        except Exception as e:
            return jsonify({'error': str(e)}), 500

    def create_invoice(self):
        data = request.json
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        try:
            result = self.service.create_invoice(data)
            return jsonify({'message': 'Invoice saved successfully', 'id': result['id']}), 201
        except Exception as e:
            return jsonify({'error': str(e)}), 500

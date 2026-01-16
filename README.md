
# AI Document Extractor

This project is a full-stack application to extract structured data from invoices using AI (Google Gemini) or a Mock Provider.

## 🚀 Quick Start

### 1. Backend (Flask)
The backend handles API requests, database operations, and AI extraction.

```bash
cd backend

# Create Virtual Env
python3 -m venv venv
source venv/bin/activate

# Install Dependencies
pip install -r requirements.txt

# Run Server
# Option A: Mock Mode (Default - No API Key required)
python run.py

# Option B: Real AI Mode (Requires Google API Key)
export GOOGLE_API_KEY="your_api_key_here"
python run.py
```
*Server runs at `http://localhost:5000`*

### 2. Frontend (Next.js)
The frontend provides the interactive dashboard.

```bash
cd frontend

# Install Dependencies
npm install

# Run Development Server
npm run dev
```
*App runs at `http://localhost:3000`*

## 🏗️ Architecture & Configuration

### Backend Structure
Refactored into a scalable layered architecture (Flattened in `app/`):
- **Routes**: `app/routes.py` (Entry point)
- **Controllers**: `app/invoice_controller.py`
- **Services**: `app/invoice_service.py`
- **Repositories**: `app/invoice_repository.py`
- **Extraction**: `app/extraction/` (Factory, Base, Mock, Gemini)


### Database
- **SQLite**: Local file database `app.db` created automatically in the root folder.
- **Tables**: `sales_order_header`, `sales_order_detail`.

### Sample Invoices
Sample images for testing are located in `backend/sample_invoices`.

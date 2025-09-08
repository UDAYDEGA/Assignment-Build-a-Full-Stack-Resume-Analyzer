
# Resume Analyzer - Project Scaffold

This archive contains a scaffold for the Resume Analyzer assignment.
It includes a Backend (Node/Express) and a Frontend (React) with basic functionality and placeholder/mock implementations so you can run and extend it.

## Quick Start (Backend)

1. Install dependencies:
   ```
   cd backend
   npm install
   ```

2. Create a PostgreSQL database and run the SQL in `db_init.sql` (or manually create the `resumes` table).

3. Copy `.env.example` to `.env` and fill in credentials.

4. Start the server:
   ```
   npm run start
   ```
   The backend will run on port 5000 by default.

## Quick Start (Frontend)

1. Install dependencies:
   ```
   cd frontend
   npm install
   ```

2. Start the React development server:
   ```
   npm start
   ```
   The frontend expects the backend at http://localhost:5000

## Notes & Next Steps

- `services/analysisService.js` currently uses a mock LLM. Replace `mockLLMAnalysis` with a real call to Google Gemini using `@google/generative-ai` SDK and proper prompt engineering.
- Add authentication, validation, file storage, and improved parsing for production readiness.
- Add sample resume PDFs into `sample_data/` to test parsing.

Good luck — be corporate, be confident, and deploy!


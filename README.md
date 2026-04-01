# Candidate Verification Application — UI Wireframe

Interactive wireframe prototype for AU Small Finance Bank's Candidate Verification Application.  
Built as part of the Product Manager Assignment to demonstrate the proposed UI/UX for an internal HR tool that validates candidate identity documents (Aadhaar, PAN, UAN) via external APIs.

## Screenshots

### Dashboard
- Summary cards showing Total, Verified, Pending, and Failed candidates
- Filterable data table with search, status, date, and recruiter filters
- Click "View" on any candidate to see their verification details

### New Verification
- Input form with fields for Candidate Name, Position, Aadhaar, PAN, UAN
- Format validation and "Verify All" button with loading state
- Bulk CSV upload option for batch verification

### Verification Results
- Individual document status cards (Aadhaar, PAN, UAN) with fetched details
- Cross-field name mismatch alert
- Action buttons: Approve, Reject, Retry, Escalate to Lead

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher (download the LTS version)
- npm (comes bundled with Node.js)

## How to Run

1. **Clone this repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/candidate-verify.git
   cd candidate-verify
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser** and go to the URL shown in terminal (usually `http://localhost:5173`)

## Project Structure

```
candidate-verify/
├── index.html          # HTML entry point
├── package.json        # Dependencies and scripts
├── vite.config.js      # Vite configuration
├── .gitignore          # Git ignore rules
├── README.md           # This file
└── src/
    ├── main.jsx        # React entry point
    └── App.jsx         # Main application (all screens)
```

## Tech Stack

- **React 18** — UI framework
- **Vite** — Build tool and dev server
- **Lucide React** — Icon library
- **Inline CSS** — No external stylesheets (single-file architecture)

## Features Demonstrated

- Role-based sidebar navigation (Dashboard, New Verification, Candidates, Reports, Settings)
- Collapsible sidebar with smooth transitions
- Real-time verification simulation with loading states
- Status badges with color-coded indicators (Verified, Failed, Pending, Flagged)
- Cross-field name mismatch detection alert
- Responsive data table with pagination
- Action buttons for HR workflow (Approve, Reject, Retry, Escalate)
- Phase 2 placeholder screens for Reports and Settings

## Tool Used

Custom React prototype built with React + Vite + Lucide Icons

## Author

Built for the AU Small Finance Bank — Product Manager Assignment

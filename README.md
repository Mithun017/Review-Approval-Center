# Review & Approval Center 📋

A modern, centralized web application for managing organizational approval workflows. This system streamlines the process of submitting, tracking, and approving requests such as budgets, documents, and leave applications.

## 🚀 Live Demo
**[Click here to view the Live App on Vercel](https://review-and-approval-center-dj5x9ew6r-mithuns-projects-36f7cd36.vercel.app)**

---

## ✨ Features

### For Employees (Requestors)
- **Unified Submission**: Submit various request types (Budget, Document Review, Vacation, etc.) from a single portal.
- **Real-time Tracking**: Monitor the status of your requests (Submitted, In Review, Approved, Rejected).
- **History Log**: View comments and approval history for each request.

### For Managers (Approvers)
- **Dedicated Dashboard**: View a "Pending Your Approval" queue.
- **Quick Actions**: Approve or Reject requests with a single click.
- **Contextual Review**: See full request details, amounts, and descriptions before acting.

### System Highlights
- **Role-Based Access**: Secure login for Requestors and Approvers.
- **Responsive Design**: Works seamlessly on desktop and mobile.
- **Real-time Database**: Powered by Firebase Firestore for instant updates.

---

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3 (Custom Design System), JavaScript (ES6 Modules)
- **Backend**: Firebase Authentication & Firestore Database
- **Hosting**: Vercel (Static Web Hosting)

---

## ⚙️ How to Run Locally

### Prerequisites
- A Google Firebase Project (Configured in `firebase-config.js`)
- VS Code (Recommended) OR Python

### Option 1: VS Code Live Server (Easiest)
1.  Open the project folder `Review-Approval-Center` in VS Code.
2.  Right-click on `index.html`.
3.  Select **"Open with Live Server"**.
4.  The app will open in your browser automatically.

### Option 2: Python Server
1.  Open your terminal/command prompt.
2.  Navigate to the project folder:
    ```bash
    cd "path/to/Review-Approval-Center"
    ```
3.  Start the server:
    ```bash
    python -m http.server 8000
    ```
4.  Open your browser to: `http://localhost:8000`

---

## ☁️ How to Deploy to Vercel

This project is optimized for Vercel deployment.

1.  **Install Vercel CLI** (if not installed):
    ```bash
    npm install -g vercel
    ```
2.  **Deploy**:
    Run this command in the project root:
    ```bash
    vercel --prod
    ```
3.  **Follow the prompts**:
    - Accept default settings (Directory: `./`).
    - Vercel will detect it as a static site and deploy it.

---

## 📂 Project Structure

```text
Review-Approval-Center/
├── index.html          # Login & Registration Page
├── dashboard.html      # Main User Dashboard
├── new-request.html    # Request Submission Form
├── admin.html          # Approvers Directory (Admin View)
├── app.js              # Main Application Logic
├── auth.js             # Authentication Handler
├── firebase-config.js  # Firebase Configuration
└── styles.css          # Global Stylesheet
```

## 📄 License
This project is open source and available under the [MIT License](LICENSE).

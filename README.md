# Review & Approval Center 📋

A modern, centralized web application for managing organizational approval workflows. This system streamlines the process of submitting, tracking, and approving requests such as budgets, documents, and leave applications.

## 🚀 Features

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
- **Hosting**: Static Web Hosting (GitHub Pages, Vercel, or Local Server)

---

## ⚙️ Setup & Installation

### Prerequisites
- A Google Firebase Project
- Python (for local testing) or any web server

### 1. Clone the Repository
```bash
git clone https://github.com/Mithun017/Review-Approval-Center.git
cd Review-Approval-Center
```

### 2. Configure Firebase
1.  Create a project at [Firebase Console](https://console.firebase.google.com/).
2.  Enable **Authentication** (Email/Password).
3.  Enable **Firestore Database** (Start in Test Mode).
4.  Copy your web app configuration.
5.  Open `firebase-config.js` and paste your credentials:
    ```javascript
    const firebaseConfig = {
        apiKey: "YOUR_API_KEY",
        authDomain: "YOUR_PROJECT.firebaseapp.com",
        projectId: "YOUR_PROJECT_ID",
        // ...
    };
    ```

### 3. Run Locally
You can use Python's built-in server for testing:
```bash
python -m http.server 8000
```
Open your browser to: `http://localhost:8000`

---

## 📖 Usage Guide

### 1. Registration
- **Requestor**: Sign up with any email. Select Role: `Requestor`.
- **Approver**: Sign up with any email. Select Role: `Approver`.
  - *Note: For the approval flow to work, both users should ideally be in the same Department.*

### 2. Submitting a Request
1.  Log in as a Requestor.
2.  Click **New Request**.
3.  Fill in details (Title, Type, Amount, Priority).
4.  Submit.

### 3. Approving a Request
1.  Log in as an Approver (Manager).
2.  Check the **Dashboard**.
3.  Under "Pending Your Approval", click **Review**.
4.  Add comments and click **Approve** or **Reject**.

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

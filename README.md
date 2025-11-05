Dynamic Data Table Manager

A clean, modern web app for managing and visualizing data — built with Next.js 14, Redux Toolkit, and Material-UI.
It lets you import, edit, and organize data directly in the browser with smart tools like CSV import/export, inline editing, and column customization.

✨ What It Does

Interactive Table: View and manage data in a sortable, paginated table.
Search Instantly: Find anything with real-time global search.
CSV Import & Export: Upload CSV files with validation, and export your filtered or customized view anytime.
Custom Columns: Show, hide, or add your own columns — your preferences stay saved.
Inline Editing: Edit rows directly inside the table, with validation for each field.
Light/Dark Mode: Switch themes easily for better readability.
Responsive Design: Works smoothly on desktop, tablet, and mobile screens.

🧠 Tech Behind the App

Framework: Next.js 14 (App Router)
Language: TypeScript
State Management: Redux Toolkit + Redux Persist
UI Library: Material-UI (MUI)
CSV Tools: PapaParse & FileSaver.js
Validation: React Hook Form ready
Storage: LocalStorage for saving user preferences

🚀 How to Run It

Clone this repo

git clone <your-repo-url>
cd dynamic-data-table

Install dependencies -
npm install

Start the app -
npm run dev


Open your browser and visit http://localhost:3000

📁 Project Overview
dynamic-data-table/
├── app/                # Next.js app entry and layout
├── components/         # UI components (table, toolbar, modals, etc.)
├── redux/              # State management (table & column slices)
├── utils/              # Helper functions (CSV, localStorage)
└── types/              # TypeScript interfaces

💡 How It Works
Importing Data

Click “Import CSV”

Upload or use the sample CSV

Invalid entries show detailed error messages

Once uploaded, the data appears instantly

Editing Records

Click the edit icon on a row

Update values directly in the table

Save or cancel — validation ensures only correct data is accepted

Managing Columns

Open “Manage Columns”

Show/hide columns or add new custom ones

Your layout is saved for next time

🎯 What Makes It Special

Smart sorting with clear visual feedback

Real-time search across all fields

Fully persistent state (your setup remains after refresh)

Clean MUI design and smooth transitions

Works perfectly on any screen size

🧪 Test It Yourself

Try uploading:

Missing-field CSVs (to see validation)

Mixed-type data (to check sorting)

Refresh after customization (to test persistence)

Different screen sizes (for responsiveness)

🧩 Why I Built It

This project shows my ability to:

Build complex, real-world UI features

Use Redux Toolkit for structured, scalable state management

Apply TypeScript for type-safe and maintainable code

Design responsive, user-friendly interfaces with MUI

Handle data import/export and inline editing elegantly

Built with ❤️ using Next.js, Redux Toolkit, and Material-UI.
A project focused on usability, performance, and real-world functionality.
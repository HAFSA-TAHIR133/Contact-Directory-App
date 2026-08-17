#  Contact Directory App

A full-stack contact management application built with **Next.js (App Router)**, **React Server Components**, **Server Actions**, **Sequelize ORM**, and **Tailwind CSS / shadcn/ui**.

---

##  Features

- **Full CRUD Operations**: Create, Read, Update, and Delete contacts smoothly.
- **Server Actions**: Direct server-side data mutations without needing explicit API routes.
- **Server Components & Client Components**: Optimized rendering strategy using React Server Components for data fetching and Client Components for interactive UI elements.
- **Form Validation**: Powered by `react-hook-form` with custom error messaging and clean field validation.
- **Interactive UI**: Confirmation modals built with `shadcn/ui` Alert Dialogs and real-time toast feedback.
- **Styled with Tailwind CSS**: Custom dark & light theme styling with glowing focus states.

---

##  Tech Stack

- **Framework**: [Next.js 14+](https://nextjs.org/) (App Router)
- **Frontend**: React, Tailwind CSS, shadcn/ui
- **Form Handling**: React Hook Form
- **Database & ORM**: PostgreSQL / MySQL with [Sequelize ORM](https://sequelize.org/)
- **State & Notifications**: React State, shadcn Toast

---

##  Project Structure

```text
├── app/
│   ├── actions.js                 # Server Actions for CRUD logic
│   ├── contacts/
│   │   ├── page.js                # Contacts list page (Server Component)
│   │   ├── DeleteContactButton.jsx # Delete confirmation dialog component
│   │   ├── add/
│   │   │   └── page.js            # Add new contact form page
│   │   └── edit/
│   │       └── [id]/
│   │           ├── page.js        # Edit contact page wrapper
│   │           └── EditContactForm.js # Edit contact client form
│   ├── layout.js                  # Root application layout
│   └── page.js                    # Home / landing redirect
├── components/
│   └── ui/                        # shadcn/ui components (Toast, Alert Dialog)
├── models/                        # Sequelize database models & connection
│   ├── index.js
│   ├── Contact.js
│   └── sequelize.js
├── public/                        # Static assets & screenshots
└── README.md
```

---

##  Application Screenshots

### 1. Contact Directory Overview
<img width="1920" height="878" alt="image" src="https://github.com/user-attachments/assets/35d66742-690a-4f55-848a-ed83622f6958" />

### 2. Add New Contact
<img width="1920" height="981" alt="image" src="https://github.com/user-attachments/assets/2e91ae8c-ed28-43e3-88d9-559e9e867dfb" />

### 3. Edit Contact
<img width="1920" height="946" alt="image" src="https://github.com/user-attachments/assets/4d4e6dbf-8c2f-4080-a119-1438a4884a08" />

### 4. Delete Confirmation Dialog
<img width="1920" height="1089" alt="image" src="https://github.com/user-attachments/assets/cea48232-ae87-48d8-8d1d-4e0ffcefdcff" />

---

##  Getting Started

### Prerequisites
- Node.js 18+ installed
- PostgreSQL / MySQL database running locally or hosted

### Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd contact-directory
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory and add your database configuration:
   ```env
   DB_NAME=contact_db
   DB_USER=localhost
   DB_PASS=your_db_password
   DB_HOST=localhost
   DB_PORT=5432
   ```

4. **Run the Development Server:**
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

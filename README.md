# Contact List Application

An educational **Contact List** web application built with React, TypeScript, Vite, React Router, and TanStack Query. The app allows users to register or sign in and manage their personal contacts with full CRUD functionality.

**Author:** Denys Starchenko

---

## Tech Stack

- **Frontend Framework:** React + TypeScript
- **Build Tool:** Vite
- **Routing:** React Router
- **Data Fetching & State Management:** TanStack Query (React Query)
- **Styling:** SCSS Modules + CSS Custom Properties (Variables) & Mixins

---

## Features

- **Authentication & Route Protection:** Sign in with an existing email or register a new account, with protected private routes (`ProtectedRoute`) for authenticated users.
- **Contacts Management (CRUD):**
  - View the list of all saved contacts.
  - Create a new contact (Name, Phone, E-mail).
  - Edit existing contact details.
  - Delete contacts with instant cache invalidation.
- **Optimistic & Cached Data:** Automatic query caching, loading states, and error handling powered by TanStack Query.
- **Modular Styling:** Reusable SCSS mixins and CSS color variables for consistent UI design across all pages and components.

---

## Project Structure

```text
src/
├── api/            # API endpoints for contacts and user authentication
├── components/     # Reusable UI and routing components (Navbar, ProtectedRoute)
├── config/         # Application route constants
├── context/        # React Context for authentication state
├── pages/          # Page components (Contacts, ContactForm, Login, About)
├── styles/         # Global CSS variables and reusable SCSS mixins
└── types/          # TypeScript interfaces and type definitions (index.ts)
```

---

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository:**

   ```bash
   git clone <your-repository-url>
   cd <project-folder>
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**

   ```bash
   npm run dev
   ```

4. **Start the mock API server (if applicable):**
   ```bash
   # Example if using json-server
   npx json-server --watch db.json --port 3001
   ```

---

## Available Scripts

- `npm run dev` — Runs the app in development mode.
- `npm run build` — Builds the app for production.
- `npm run preview` — Previews the production build locally.

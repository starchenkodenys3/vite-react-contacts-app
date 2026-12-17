# Contact List Application (Redux Toolkit Edition)

An educational **Contact List** web application built with React, TypeScript, Vite, React Router, and Redux Toolkit. The app allows users to register or sign in and manage their personal contacts with full CRUD functionality.

**Author:** Denys Starchenko

---

## Tech Stack

- **Frontend Framework:** React + TypeScript
- **Build Tool:** Vite
- **Routing:** React Router
- **State Management & Async Logic:** Redux Toolkit (`createSlice`, `createAsyncThunk`) + React Redux
- **Styling:** SCSS Modules + CSS Custom Properties (Variables) & Mixins

---

## Features

- **Authentication & Route Protection:** Sign in with an existing email or register a new account via Redux async thunks, with persistent session storage (`localStorage`) and protected routes (`ProtectedRoute` / `GuestRoute`).
- **Contacts Management (CRUD):**
  - View the list of all saved contacts.
  - Create a new contact (Name, Phone, E-mail).
  - Edit existing contact details (with automatic fallback fetch on page reload).
  - Delete contacts with per-item loading state tracking.
- **Centralized State Architecture:** Predictable state updates, loading indicators, and error handling across `users` and `contacts` slices.
- **Modular Styling:** Reusable SCSS mixins and CSS color variables for consistent UI design across all pages and components.

---

## Project Structure

```text
src/
├── api/            # API endpoints for contacts and user authentication
├── app/            # Redux store configuration and typed hooks (useAppDispatch, useAppSelector)
├── components/     # Reusable UI and routing components (Navbar, ProtectedRoute, GuestRoute)
├── config/         # Application route constants
├── pages/          # Page components (Contacts, ContactForm, Login, Logout, About)
├── redux/          # Feature slices and async thunks (usersSlice, contactsSlice)
├── styles/         # Global CSS variables and reusable SCSS mixins
└── types/          # TypeScript interfaces and type definitions
```

---

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/starchenkodenys3/vite-react-contacts-app.git
   cd vite-react-contacts-app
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

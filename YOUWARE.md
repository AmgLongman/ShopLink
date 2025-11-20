# YOUWARE Affiliate Product Showcase

This is a mobile-first React application designed to showcase affiliate products from Amazon and eBay. It features a clean, searchable product list and tracks user clicks locally. It is backed by a Cloudflare Worker and D1 database.

## Project Status

- **Project Type**: React + TypeScript Mobile Web Application
- **Entry Point**: `src/main.tsx`
- **Build System**: Vite 7.0.0
- **Styling System**: Tailwind CSS 3.4.17
- **Backend**: Cloudflare Worker (`backend/src/index.ts`)
- **Database**: D1 (SQLite)

## Architecture

### High-Level Structure

The project is a split architecture:
1.  **Frontend (`src/`)**: A Single Page Application (SPA) built with React. It handles the UI, client-side routing (simulated in `App.tsx`), and user interactions.
2.  **Backend (`backend/`)**: A serverless API built on Cloudflare Workers. It manages the SQLite database (D1) and handles CRUD operations for products.

### Key Components

-   **`src/App.tsx`**: Main layout and client-side routing logic.
-   **`src/utils/productData.ts`**: The bridge between Frontend and Backend. Contains all `fetch` calls to the API.
-   **`backend/src/index.ts`**: The API entry point. Handles routing (`/api/products`, `/api/admin/check`) and database queries.

### Database Schema

**Table: `products`**
-   `id`: INTEGER PRIMARY KEY
-   `name`: TEXT
-   `description`: TEXT
-   `price`: REAL
-   `currency`: TEXT
-   `image_url`: TEXT
-   `affiliate_link`: TEXT
-   `platform`: TEXT
-   `category`: TEXT
-   `created_at`: DATETIME

## Development Commands

### Frontend
-   **Install dependencies**: `npm install`
-   **Start dev server**: `npm run dev`
-   **Build for production**: `npm run build`
-   **Preview production build**: `npm run preview`

### Backend
-   **Deploy worker**: `npm run deploy` (inside `backend/` directory)

## Authentication & Security

-   **Admin Access**: Protected by `X-Encrypted-Yw-ID` header. The backend compares this against a hardcoded `ADMIN_ID`.
-   **Frontend Auth**: Checks `/api/admin/check` to determine if the current user is an admin and conditionally renders the Admin Dashboard.

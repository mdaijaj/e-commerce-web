# E-Commerce Web Application

## Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Setup Instructions](#setup-instructions)
- [API Endpoints](#api-endpoints)
- [Deployment](#deployment)
- [Architectural Decisions](#architectural-decisions)
- [Postman Collection](#postman-collection)
- [Live Demo](#live-demo)

## Overview
This is a minimal e-commerce web application where users can browse products, add them to a cart, and complete a checkout process. The backend provides RESTful APIs for managing products, users, orders, and carts. Authentication is managed using Firebase Authentication (Email/Google Sign-In). The frontend is built with React.js (Next.js/Vite) and TypeScript for an optimized experience.

## Features
### User Authentication (Firebase)
- Sign up and log in via Email/Password or Google Sign-In.
- View and update user profiles.
- Session persistence with Firebase Authentication.

### Product Management
- Display a list of products with:
  - Name, Image, Price, Category, Stock Availability.
- Filter products by category and price range.
- Only admin users can add, edit, or delete products (RBAC with Firebase Admin SDK).

### Shopping Cart
- Users can add/remove products from the cart.
- Display total cart price dynamically.
- Cart persistence:
  - Local storage for guest users.
  - Database storage for logged-in users.

### Checkout & Order Management
- Checkout process includes:
  - Shipping address.
  - Mock payment method (no real integration).
- Orders are recorded and linked to users.
- Users can view past orders with statuses: Pending, Shipped, Delivered.

## Tech Stack
### Frontend
- React.js + TypeScript (Next.js or Vite for performance optimization)
- Firebase Authentication SDK
- React Query / Axios for API calls
- TailwindCSS / Material UI for styling
- Context API / Redux / Zustand for state management

### Backend
- Node.js + Express
- PostgreSQL / Firestore
- Firebase Admin SDK for authentication verification
- Role-Based Access Control (RBAC) for admin features

### Deployment
- Backend: Firebase Functions
- Frontend: Vercel / Netlify / Firebase Hosting

## Setup Instructions
### Prerequisites
- Node.js & npm installed
- Firebase account setup
- PostgreSQL database (if using PostgreSQL)

### Backend Setup
1. Clone the repository:
   ```sh
   git clone https://github.com/your-repo/ecommerce-app.git
   cd ecommerce-app/backend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Set up environment variables in a `.env` file:
   ```env
   FIREBASE_PROJECT_ID=your_project_id
   FIREBASE_CLIENT_EMAIL=your_client_email
   FIREBASE_PRIVATE_KEY=your_private_key
   DATABASE_URL=your_postgres_url
   ```
4. Start the backend server:
   ```sh
   npm start
   ```

### Frontend Setup
1. Navigate to frontend folder:
   ```sh
   cd ../frontend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Set up environment variables in a `.env.local` file:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   ```
4. Start the frontend server:
   ```sh
   npm run dev
   ```

## API Endpoints
| Method | Endpoint           | Description            |
|--------|-------------------|------------------------|
| POST   | /auth/login       | Firebase login        |
| GET    | /products         | Get all products      |
| GET    | /products/:id     | Get product details   |
| POST   | /cart             | Add product to cart   |
| GET    | /cart             | Retrieve user’s cart  |
| POST   | /checkout         | Complete an order     |
| GET    | /orders           | Retrieve order history |

## Deployment
- Backend is deployed using Firebase Functions.
- Frontend is deployed on Vercel/Netlify/Firebase Hosting.

## Architectural Decisions
- **Next.js/Vite:** Optimized performance and SEO-friendly frontend.
- **Firebase Authentication:** Simple and secure authentication.
- **PostgreSQL/Firestore:** Relational or document-based storage depending on scalability needs.
- **React Query/Axios:** Efficient data fetching.
- **Context API/Redux/Zustand:** Scalable state management.

## Postman Collection
https://universal-meteor-844958.postman.co/workspace/New-Team-Workspace~51116acb-cbf4-46c2-bb05-3e10f289927c/collection/19976126-1c19e9ca-241e-4af3-a0a9-257bc307f4ea?action=share&creator=19976126&active-environment=19976126-0494818f-b43b-4fc8-8e44-ff6ea59840b1


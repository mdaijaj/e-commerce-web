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
The backend services expose interactive Swagger UI documentation and their OpenAPI JSON specs:

| Service | Swagger UI | OpenAPI JSON |
|---------|------------|--------------|
| Auth (default port 4001) | `/api-docs` | `/api-docs.json` |
| Product (default port 4002) | `/api-docs` | `/api-docs.json` |
| Order (default port 4003) | `/api-docs` | `/api-docs.json` |

For example, the auth service docs are available at `http://localhost:4001/api-docs`.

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



                         React / TypeScript
                                │
                      s          ▼
                       CDN / Load Balancer
                                │
                                ▼
                           API Gateway
                                │
        ┌───────────────────────┼────────────────────────┐
        │                       │                        │
        ▼                       ▼                        ▼
    Auth/User               Product                 Order
        │                       │                        │
        ▼                       ▼                        ▼
   PostgreSQL               MongoDB                PostgreSQL
                                │
                                │ product events
                                ▼
                              Kafka
                                │
                  ┌─────────────┼─────────────┐
                  ▼             ▼             ▼
             Search        Analytics     Recommendation
              Indexer
                  │
                  ▼
            Elasticsearch


 Cart ───────────────► Redis

 Inventory ──────────► MySQL

 Payment ────────────► PostgreSQL

 Notification
      ▲
      │
    Kafka
      │
 ┌────┼──────────────┐
 ▼    ▼              ▼
Email SMS          Push/WebSocket


                         AI Agent
                            │
          ┌─────────────────┼──────────────────┐
          ▼                 ▼                  ▼
    Elasticsearch       RAG/Vector DB      Backend Tools
    Product Search       Policies/Docs      Orders/Inventory


                             ┌───────────────────┐
                         │      Users        │
                         │ Web / Mobile      │
                         └─────────┬─────────┘
                                   │
                                   ▼
                         ┌───────────────────┐
                         │    CloudFront     │
                         │       / CDN       │
                         └─────────┬─────────┘
                                   │
                                   ▼
                         ┌───────────────────┐
                         │   WAF / Firewall  │
                         └─────────┬─────────┘
                                   │
                                   ▼
                         ┌───────────────────┐
                         │ Load Balancer     │
                         └─────────┬─────────┘
                                   │
                                   ▼
                         ┌───────────────────┐
                         │   API Gateway     │
                         └─────────┬─────────┘
                                   │
          ┌────────────────────────┼─────────────────────────┐
          │                        │                         │
          ▼                        ▼                         ▼
      Auth/User               Product/Search             Cart
      Services                 Services                  Service
          │                        │                         │
          ▼                        ▼                         ▼
     PostgreSQL                MongoDB                  Redis
                                   │
                                   ▼
                             Elasticsearch
                                   │
                                   │
          ┌────────────────────────┼────────────────────────┐
          │                        │                        │
          ▼                        ▼                        ▼
       Order                  Payment                  Inventory
       Service                Service                   Service
          │                        │                        │
          ▼                        ▼                        ▼
     PostgreSQL              PostgreSQL                  MySQL
          │                        │                        │
          └────────────────────────┼────────────────────────┘
                                   │
                                   ▼
                                Kafka
                                   │
             ┌─────────────────────┼─────────────────────┐
             │                     │                     │
             ▼                     ▼                     ▼
      Notification             Analytics          Recommendation
        Service                 Service               Service
             │
       ┌─────┼─────┐
       ▼     ▼     ▼
     Email   SMS   Push


                              ┌──────────────────────┐
                         │       CDN / WAF       │
                         └──────────┬───────────┘
                                    │
                         ┌──────────▼───────────┐
                         │    Load Balancer     │
                         └──────────┬───────────┘
                                    │
                         ┌──────────▼───────────┐
                         │     API Gateway      │
                         └──────────┬───────────┘
                                    │
       ┌────────────────────────────┼────────────────────────────┐
       │                            │                            │
       ▼                            ▼                            ▼
 ┌───────────┐               ┌───────────┐                ┌───────────┐
 │   Auth    │               │   User    │                │  Product  │
 │  Service  │               │  Service  │                │  Service  │
 └───────────┘               └───────────┘                └─────┬─────┘
                                                               │
                                                               ▼
                                                        ┌──────────────┐
                                                        │Search Service │
                                                        └──────────────┘

       ┌─────────────────────────────────────────────────────────────┐
       │                                                             │
       ▼                                                             ▼
 ┌───────────┐                                                ┌───────────┐
 │   Cart    │                                                │  Pricing  │
 │  Service  │                                                │  Service  │
 └─────┬─────┘                                                └───────────┘
       │
       ▼
 ┌───────────┐
 │   Order   │
 │  Service  │
 └─────┬─────┘
       │
       ├──────────────► Payment Service
       │
       ├──────────────► Inventory Service
       │
       ├──────────────► Shipping Service
       │
       └──────────────► Notification Service


                 ┌─────────────────────────────┐
                 │       Kafka Cluster         │
                 │                             │
                 │ order.created               │
                 │ payment.completed           │
                 │ inventory.updated            │
                 │ shipment.created             │
                 │ user.registered              │
                 └─────────────┬───────────────┘
                               │
             ┌─────────────────┼──────────────────┐
             ▼                 ▼                  ▼
       Notification        Analytics         Recommendation
          Service            Service              Service




1. panel:-
Customer App
Admin App
Seller App
Operations Dashboard

2. microservice:-
API Gateway:

Auth Service
User Service
Product Service
Category Service
Search Service

Cart Service
Order Service
Payment Service
Inventory Service

Shipping Service
Notification Service
Review Service

Recommendation Service
Analytics Service
AI Agent Service
important;-
API Gateway
Auth
Product
Cart
Order
Payment
Inventory

3. Database-per-service 
 User Service       → PostgreSQL
 Product Service    → MongoDB
 Order Service      → PostgreSQL
 Payment Service    → PostgreSQL
 Inventory Service  → MySQL
 Cart Service       → Redis
 Search Service     → Elasticsearch
 Notification       → MongoDB
 Analytics           → Elasticsearch
 AI/RAG              → Vector DB


4. Cache use:-
Session management
Rate limiting
Distributed locks
Idempotency
Product caching
Hot data
Temporary tokens

5. Kafka — very important
Instead of:
Order Service
      ↓
Payment
      ↓
Inventory
      ↓
Notification

should be this:-
Order Service
      │
      │ order.created
      ▼
     Kafka
      │
      ├──────────────► Payment
      │
      ├──────────────► Inventory
      │
      ├──────────────► Notification
      │
      └──────────────► Analytics


Now services don't need to synchronously call every other service.
Events
user.created
product.created
order.created
order.confirmed
payment.initiated
payment.completed
payment.failed
inventory.reserved
inventory.released
shipment.created
shipment.delivered
This teaches event-driven architecture.


6. Notification Service
Make this a proper independent service.

                 Notification Service
                         │
          ┌──────────────┼──────────────┐
          ▼              ▼              ▼
        Email           SMS          Push
          │              │              │
          ▼              ▼              ▼
      Provider A     Provider B      FCM/APNs

Kafka
  ↓
Notification Consumer
  ↓
Template Engine
  ↓
Notification Router
  ↓
Email / SMS / Push / WebSocket

For example:

order.created
      ↓
Kafka
      ↓
Notification Service
      ↓
"Your order has been received."
      ↓
Email + Push

This is a great opportunity to learn retries, dead-letter queues, idempotency, and failure handling.


7. Docker

Every service should run independently.

docker-compose

├── api-gateway
├── auth-service
├── product-service
├── order-service
├── payment-service
├── inventory-service
├── notification-service
├── mongodb
├── redis
└── kafka

Then learn:

Dockerfile
Docker Compose
Multi-stage builds
Image optimization
Health checks
Environment configuration
Container networking
8. Kubernetes

Then move from:

Docker Compose

to:

Kubernetes

Architecture:

                 Kubernetes Cluster

                 Ingress
                    │
              API Gateway
                    │
        ┌───────────┼───────────┐
        ▼           ▼           ▼
      Auth       Product       Order
       Pods        Pods         Pods
        │           │           │
     HPA         HPA          HPA

Learn:

Pods
Deployments
Services
ConfigMaps
Secrets
Ingress
HPA
StatefulSets
Persistent Volumes
Namespaces
Rolling deployments
Liveness probes
Readiness probes
9. Horizontal scaling

This is where your project becomes genuinely interesting.

Suppose Product Service receives huge traffic.

Instead of:

Product Service
      ↓
    1 Pod

Kubernetes can run:

Product Service

Pod 1
Pod 2
Pod 3
Pod 4
Pod 5
Pod 6
Pod 7

with:

Load Balancer
      ↓
 ┌────┼────┬────┐
 ↓    ↓    ↓    ↓
P1   P2   P3   P4

And HPA can scale based on CPU/memory/custom metrics.

10. CI/CD

Use GitHub Actions.

Developer
    ↓
Git Push
    ↓
GitHub
    ↓
Tests
    ↓
Lint
    ↓
Build Docker Image
    ↓
Security Scan
    ↓
Push Image
    ↓
Deploy
    ↓
Kubernetes

Eventually:

dev → staging → production

with:

automated tests
Docker image versioning
deployment strategies
rollback
secrets management
11. Observability

This is something many portfolio projects completely miss.

Add:

Prometheus
     +
Grafana
     +
Centralized Logs
     +
Distributed Tracing

You should be able to answer:

Why did order #123 fail?

and trace:

Frontend
 ↓
API Gateway
 ↓
Order Service
 ↓
Kafka
 ↓
Payment Service
 ↓
Notification Service

This is where you start thinking like a production engineer rather than only a CRUD developer.

🤖 12. AI Agent

This is where I'd make your project different from a traditional e-commerce clone.

Create an AI Shopping Agent.

User:

"I need a laptop for programming and occasional gaming under ₹80,000."

Agent:

User
 ↓
AI Agent
 ↓
Understand requirements
 ↓
Search products
 ↓
Filter price
 ↓
Compare specifications
 ↓
Check inventory
 ↓
Check reviews
 ↓
Recommend products

The agent can have tools:

search_products()
get_product_details()
check_inventory()
compare_products()
get_order_status()
get_user_orders()
create_cart()

With proper authorization, some actions can be transactional.

🧠 13. RAG

Give the AI access to:

Product manuals
Product specifications
Return policy
Shipping policy
Warranty information
FAQs

Architecture:

Documents
    ↓
Chunking
    ↓
Embeddings
    ↓
Vector Database
    ↓
Retriever
    ↓
LLM
    ↓
AI Agent

Then users can ask:

"Does this laptop support two external monitors?"

The agent retrieves the relevant product documentation rather than relying only on its pretrained knowledge.

14. Agentic workflow

Eventually:

User
 │
 ▼
AI Agent
 │
 ├── Product Search
 │
 ├── Recommendation
 │
 ├── Inventory Check
 │
 ├── Cart
 │
 ├── Order Status
 │
 └── Customer Support

This gives you exposure to:

LLM + tools + RAG + memory + workflows + authorization + production integration.

📈 15. "Billions of users" — important distinction

Don't make the claim:

"My application handles billions of users."

unless you've actually load-tested and demonstrated that.

Instead, design the architecture around horizontal scalability and test progressively:

1,000 users
       ↓
10,000
       ↓
100,000
       ↓
1 million
       ↓
10 million+

Then measure:

Requests/second
latency
error rate
throughput
Kafka consumer lag
cache hit ratio
DB performance
pod utilization
recovery time

The engineering question becomes:

What is the bottleneck when traffic increases 10×?

That's a much better senior-level interview discussion.

🧩 Final technology stack

I'd use approximately:

                    FRONTEND
              React + TypeScript
                       │
                       ▼
                 API Gateway
                       │
             ┌─────────┴─────────┐
             │                   │
       Microservices          AI Agent
             │                   │
             ▼                   ▼
         Node.js              Python/Node
         TypeScript              │
             │                   │
       ┌─────┴─────┐          RAG
       │           │           │
    MongoDB     PostgreSQL   Vector DB
       │           │
       └─────┬─────┘
             │
          Redis
             │
           Kafka
             │
      ┌──────┼──────┐
      ▼      ▼      ▼
 Notification Analytics Recommendation

             │
           Docker
             │
        Kubernetes
             │
             AWS
             │
        CI/CD Pipeline
             │
      GitHub Actions
             │
       Observability
    Prometheus + Grafana
🎯 The learning progression I recommend

Don't build everything simultaneously.

Phase 1 — Foundation

MERN + TypeScript

React
Node
Express
MongoDB
Redis
JWT
RBAC
Phase 2 — Microservices
API Gateway
Auth
Product
Cart
Order
Payment
Inventory
Phase 3 — Event-driven
Kafka
Events
Consumers
Retries
DLQ
Idempotency
Saga
Phase 4 — Production
Docker
Kubernetes
AWS
CI/CD
Monitoring
Logging
Tracing
Phase 5 — Scale
Caching
Database indexing
Read replicas
Partitioning
Load balancing
Horizontal scaling
Rate limiting
Circuit breakers
Distributed locks
Phase 6 — AI
LLM
RAG
Vector DB
Tool calling
AI Agent
Agent memory
Guardrails
AI observability
Phase 7 — Load testing

Use something such as:

k6 / JMeter

and actually measure your system.
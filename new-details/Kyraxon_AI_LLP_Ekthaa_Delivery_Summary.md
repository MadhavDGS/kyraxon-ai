# Kyraxon AI LLP - Ekthaa Delivery Summary

Date: 29 May 2026

## Client
Kyraxon AI LLP

## Project Overview
Delivered the Ekthaa product suite for Kyraxon AI LLP, covering a business management mobile app, a local business discovery website, and an AI chatbot experience integrated into the platform.

## Deliverables

### 1) Ekthaa Business (Mobile App)
A modern mobile credit book and business management app for customers, products, and transactions.

**Key features**
- Secure authentication and onboarding
- Business dashboard with balances and quick actions
- Customer management and transaction history
- Product catalog with categories, stock, and pricing
- Business profile, settings, and QR features

**Tech stack**
- React Native (Expo), TypeScript
- React Navigation, Axios, AsyncStorage

**Backend**
- Production API configured at: https://ekthaa-react-business.onrender.com

**Store readiness**
- Play Store release guide, assets template, and release checklist available
- Privacy policy template and build commands documented

---

### 2) Ekthaa Website (Local Business Discovery Platform)
A full-stack discovery platform connecting customers with local businesses and services.

**Core features**
- Dynamic categories, service-based navigation, and business detail pages
- Smart search, responsive UI, and scroll-position persistence
- Geolocation with GPS + OpenStreetMap reverse geocoding
- Business data management via Appwrite

**AI chatbot (Ekthaa AI)**
- OpenRouter API integration
- RAG (Retrieval Augmented Generation)
- Vector similarity search and contextual recommendations
- Chat widget embedded in the React frontend

**Tech stack**
- Frontend: React 18 + Vite, Tailwind CSS, React Router
- Backend: Python Flask REST API
- Integrations: Appwrite, OpenRouter, Cloudinary (optional)

---

### 3) Ekthaa AI (Chatbot Module)
A conversational AI layer for product and service discovery inside the Ekthaa platform.

**Highlights**
- Natural language search for businesses and products
- Context-aware suggestions with RAG
- Fallback search for resilient responses
- API-driven integration with the platform data

---

## Deployment & Hosting

**Website deployment (documented)**
- Backend on Render: https://ekthaa-backend.onrender.com
- Frontend on Vercel: https://ekthaa-customer-website.vercel.app
- Continuous deployment configured for both services

**Website web-service deployment (alternative path)**
- Render web service hosting with Express server
- Environment variables:
  - VITE_API_BASE_URL=https://ekthaacustomer-955272392528.asia-south1.run.app/api
  - VITE_CHATBOT_API_URL=https://rag-chatbot-gaef.onrender.com

**Mobile app release**
- Play Store release checklist and assets guide included
- Submission steps documented for Android release

---

## Links (from codebase)

**Web**
- https://ekthaa.app
- https://www.ekthaa.app
- https://ekthaa.com
- https://ekthaa-customer-website.vercel.app

**Play Store**
- Ekthaa Business: https://play.google.com/store/apps/details?id=com.ekthaa.business
- Ekthaa AI (Discover): https://play.google.com/store/apps/details?id=com.ekthaa.discover

**App Store**
- Ekthaa Business: https://apps.apple.com/in/app/ekthaa-business/id6758575188
- Ekthaa AI: https://apps.apple.com/in/app/ekthaa-ai/id6759034113
- Ekthaa Business (US region): https://apps.apple.com/us/app/ekthaa-business/id6758575188
- Ekthaa AI (US region): https://apps.apple.com/us/app/ekthaa-ai/id6759034113

## Notes
- The Ekthaa platform is production-ready with clear deployment guides and environment configurations.
- Store release documentation and web deployment pipelines are included for ongoing maintenance and updates.

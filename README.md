# PayGate — Payment Gateway Microservices

A production-grade payment infrastructure built with Node.js microservices.

## Architecture

5 independent microservices communicating via REST and RabbitMQ:

- **API Gateway** (port 3000) — Single entry point, JWT auth, request routing
- **User Service** (port 3001) — Registration, login, JWT tokens
- **Transaction Service** (port 3002) — Payment processing, idempotency, Stripe integration
- **Fraud Service** (port 3003) — Rule-based fraud detection (amount limits, rate limiting)
- **Notification Service** (port 3004) — RabbitMQ consumer, real email notifications

## Tech Stack

- Node.js + TypeScript + Express
- MongoDB (separate DB per service)
- RabbitMQ (CloudAMQP) — async messaging
- Stripe — payment processing
- Docker + Docker Compose
- JWT authentication
- React + Vite + Tailwind CSS (frontend)

## Features

- ✅ JWT secured API Gateway
- ✅ Idempotency keys — duplicate payment prevention
- ✅ Fraud detection — amount limits + rate limiting
- ✅ Real Stripe payment intents
- ✅ RabbitMQ async notifications
- ✅ Real Gmail email on payment success
- ✅ Full Docker containerization

## Run Locally

```bash
docker compose up --build
```

Frontend:
```bash
cd frontend
npm install
npm run dev
```

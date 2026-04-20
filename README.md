# Assignment 13 - JWT Login/Registration with Client-Side Validation & Playwright E2E

## Overview
This project is a FastAPI full-stack web application that implements JWT-based user registration and login. It includes front-end registration and login pages, client-side validation, a protected dashboard, Playwright end-to-end tests, Docker support, and GitHub Actions CI/CD integration.

## Features
- User registration with hashed passwords
- User login with JWT authentication
- Client-side validation for registration and login
- JWT stored in localStorage
- Protected dashboard page
- Playwright end-to-end testing
- Dockerized application with PostgreSQL
- GitHub Actions CI/CD pipeline
- Docker Hub deployment

## Pages
- `/` - Home page
- `/register-page` - Register page
- `/login-page` - Login page
- `/dashboard` - Protected dashboard
- `/docs` - FastAPI Swagger docs

## Docker Repository Link
https://hub.docker.com/repository/docker/jp998/assignment13/general 

## Run Locally
```bash
docker compose up --build
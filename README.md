# ASCEND 2.2

ASCEND is a personal progression platform that turns routine, study, training, and consistency into a game-inspired experience. This version combines a premium-style frontend with a Spring Boot backend responsible for authentication, player status, missions, and progression data.

## Overview

The project is designed around the idea of treating self-development like a structured system. Users can create an account, log in, track their status, interact with missions, use a Pomodoro-based study flow, and organize progress across different pillars such as training, study, routine, and spirit.

## Key Features

- Authentication flow with register, login, session validation, and logout
- Player status screen with level, rank, EXP, streak, coins, and attributes
- Mission system with daily, weekly, and monthly progression concepts
- Pomodoro-based study area for focused sessions
- Training planner with body type and workout split guidance
- Vault, rewards, inventory, achievements, and ranking sections in the frontend
- Local development support with H2 database by default
- Optional MySQL support for a more production-like environment

## Tech Stack

- Frontend: HTML, CSS, JavaScript, Bootstrap 5
- Backend: Java 17, Spring Boot, Spring Web MVC, Spring Data JPA
- Database: H2 for local development, MySQL supported via environment configuration
- Build tooling: Gradle Wrapper
- Testing: JUnit with Spring Boot test support

## Repository Structure

```text
ascend-2/
|-- frontend/   # Interface, layout, assets, and client-side behavior
|-- backend/    # Spring Boot API, domain logic, repositories, and tests
|-- start-backend.ps1
```

## Running Locally

### 1. Install dependencies

From the project root:

```bash
npm install
```

### 2. Start frontend and backend together

From the project root:

```bash
npm run dev
```

This starts:

- Vite serving the frontend at `http://localhost:5173`
- The Spring Boot backend through `start-backend.ps1`

The frontend keeps using the existing API auto-discovery logic, so it can connect to the backend on `8082`, `8081`, or `8080`.

### 3. Backend only

If you want to run just the API, use the existing backend flow.

From the `backend` folder:

```bash
./gradlew bootRun
```

On Windows, you can also use the helper script from the project root:

```powershell
.\start-backend.ps1
```

Default backend URL:

```text
http://localhost:8082
```

If the preferred port is busy, `start-backend.ps1` attempts fallback ports automatically.

### 4. Frontend only

If you only want the frontend dev server:

```bash
npm run dev:frontend
```

You can also still open `frontend/index.html` directly in the browser or serve the folder with any static server.

## Database Configuration

The backend uses a local H2 file database by default so the project can run without extra setup.

Default local database behavior:

```text
URL: jdbc:h2:file:./data/ascend-local;MODE=MySQL;AUTO_SERVER=TRUE;LOCK_TIMEOUT=10000
Driver: org.h2.Driver
User: sa
Password: empty
```

To override the database configuration, define these environment variables:

```powershell
$env:ASCEND_DB_URL="jdbc:h2:file:./data/ascend-local;MODE=MySQL;AUTO_SERVER=TRUE;LOCK_TIMEOUT=10000"
$env:ASCEND_DB_DRIVER="org.h2.Driver"
$env:ASCEND_DB_USER="sa"
$env:ASCEND_DB_PASSWORD=""
$env:ASCEND_DB_DIALECT="org.hibernate.dialect.H2Dialect"
```

For MySQL:

```powershell
$env:ASCEND_DB_URL="jdbc:mysql://localhost:3306/ascend_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=America/Sao_Paulo"
$env:ASCEND_DB_DRIVER="com.mysql.cj.jdbc.Driver"
$env:ASCEND_DB_USER="root"
$env:ASCEND_DB_PASSWORD="your_password"
$env:ASCEND_DB_DIALECT="org.hibernate.dialect.MySQLDialect"
```

The optional initialization script is available at:

```text
backend/database/mysql-init.sql
```

## API Highlights

Main endpoints currently available:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/auth/logout`
- `GET /api/health`
- `GET /api/player/status`

Protected routes require:

```text
Authorization: Bearer <token>
```

## Tests

From the `backend` folder:

```bash
./gradlew test
```

On Windows:

```powershell
.\gradlew.bat test
```

## Project Goals

ASCEND 2.2 focuses on:

- making the interface feel more premium and organized
- centralizing personal progression data in one system
- improving the connection between routine, study, training, and rewards
- keeping local setup simple for development and iteration

## Status

This repository represents the 2.2 line of the ASCEND project and is suitable for local development, iteration, and portfolio presentation.

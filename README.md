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

## Tech Stack

- Frontend: HTML, CSS, JavaScript, Bootstrap 5
- Backend: Java 20, Spring Boot, Spring Web MVC, Spring Data JPA
- Database: H2 for local development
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

### 0. Start everything at once

From the project root, you can start the backend and the static frontend together:

```powershell
.\start-all.ps1
```

This starts:

- backend on `http://localhost:8082`
- frontend on `http://localhost:5501`

Then start Expo separately if you want the mobile shell:

```bash
npx expo start
```

### 1. Start the backend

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

### 1b. Start with Docker Compose

If Docker is already installed, you can start the backend from the project root without installing XAMPP or any local database:

```powershell
docker compose up -d --build
```

Useful commands:

```powershell
docker compose logs -f backend
docker compose ps
docker compose down
```

### 2. Open the frontend

Open `frontend/index.html` in your browser, or serve the `frontend` folder with any static server of your choice.

### 2b. Open with Expo Go

This repository now also includes a small Expo shell so you can open ASCEND in Expo Go.

From the project root:

```bash
npm install
npx expo start
```

Before scanning the QR code, start the static frontend server on your PC, for example:

```powershell
cd frontend
python -m http.server 5501
```

Then open the Expo app on your phone and point the frontend URL to:

```text
http://<IP-DA-SUA-REDE>:5501
```

The mobile shell forwards the API URL automatically using `?apiBase=http://<IP-DA-SUA-REDE>:8082/api`.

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

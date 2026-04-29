# ASCEND API

Spring Boot backend for the ASCEND personal progression platform.

## What This Service Does

The backend provides the core application logic for authentication, player progression, mission handling, and status retrieval. It is built to support the game-inspired routine system used by the ASCEND frontend.

## Stack

- Java 17
- Spring Boot 4
- Spring Web MVC
- Spring Data JPA
- H2 for local development
- MySQL support through environment variables
- Gradle Wrapper

## Requirements

- Java 17 or newer

## Local Database

By default, the API uses an H2 file database so it can run immediately without requiring MySQL.

Default settings:

```text
Path base: backend/data/ascend-local
Driver: org.h2.Driver
User: sa
Password: empty
```

This local setup already includes:

- `AUTO_SERVER=TRUE` to reduce lock conflicts between local processes
- `LOCK_TIMEOUT=10000` to tolerate short access disputes

If you want to override the database, set:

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

Optional MySQL bootstrap script:

```text
database/mysql-init.sql
```

Tables are created automatically by Hibernate on startup.

## Running the API

```bash
./gradlew bootRun
```

On Windows:

```powershell
..\start-backend.ps1
```

Default URL:

```text
http://localhost:8082
```

If port `8082` is unavailable, `start-backend.ps1` tries `8081` and then `8080`.

## Running Tests

```bash
./gradlew test
```

On Windows:

```powershell
.\gradlew.bat test
```

Tests use H2 in memory, so they do not depend on a local MySQL instance.

## Available Endpoints

- `POST /api/auth/register` creates a user and opens a session
- `POST /api/auth/login` authenticates a user
- `GET /api/auth/me` returns the authenticated user
- `POST /api/auth/logout` closes the current session
- `GET /api/health` returns API status information
- `GET /api/player/status` returns player progression and routine data

Protected routes require:

```text
Authorization: Bearer <token>
```

## Package Layout

- `config` infrastructure configuration such as CORS
- `controller` HTTP entry points
- `domain` JPA entities and enums
- `dto` request and response contracts
- `exception` centralized error handling
- `repository` persistence layer
- `service` application rules and orchestration

# ASCEND API

Backend Spring Boot do sistema ASCEND.

## Requisitos

- Java 17 ou superior
- Gradle Wrapper incluso no projeto

## Banco de dados local

Por padrao, a API usa H2 em arquivo local para facilitar a execucao imediata, sem depender de MySQL. O banco fica em:

```text
Caminho base: backend/data/ascend-local
Driver: org.h2.Driver
User: sa
Password: vazio
```

Essa configuracao ja vem preparada para desenvolvimento local com:

- `AUTO_SERVER=TRUE` para reduzir conflitos de lock entre processos locais
- `LOCK_TIMEOUT=10000` para tolerar disputas curtas de acesso

Se quiser apontar para outro banco, sobrescreva as variaveis de ambiente:

```powershell
$env:ASCEND_DB_URL="jdbc:h2:file:./data/ascend-local;MODE=MySQL;AUTO_SERVER=TRUE;LOCK_TIMEOUT=10000"
$env:ASCEND_DB_DRIVER="org.h2.Driver"
$env:ASCEND_DB_USER="sa"
$env:ASCEND_DB_PASSWORD=""
$env:ASCEND_DB_DIALECT="org.hibernate.dialect.H2Dialect"
```

Se preferir usar MySQL, sobrescreva tambem a URL, o driver e o dialect:

```powershell
$env:ASCEND_DB_URL="jdbc:mysql://localhost:3306/ascend_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=America/Sao_Paulo"
$env:ASCEND_DB_DRIVER="com.mysql.cj.jdbc.Driver"
$env:ASCEND_DB_USER="root"
$env:ASCEND_DB_PASSWORD="sua_senha"
$env:ASCEND_DB_DIALECT="org.hibernate.dialect.MySQLDialect"
```

O script opcional para preparar MySQL continua em:

```text
backend/database/mysql-init.sql
```

As tabelas sao criadas automaticamente pelo Hibernate quando o backend inicia.

## Como executar

```bash
SERVER_PORT=8082 ./gradlew bootRun
```

No Windows:

```bash
..\start-backend.ps1
```

Por padrao, este projeto tenta subir em `http://localhost:8082`. Se a porta estiver ocupada, `start-backend.ps1` faz fallback automatico para `8081` e depois `8080`.

## Como testar

```bash
./gradlew test
```

No Windows:

```bash
gradlew.bat test
```

Os testes continuam usando H2 em memoria para nao depender do MySQL local.

## Endpoints

- `POST /api/auth/register`: cria usuario e abre sessao
- `POST /api/auth/login`: autentica usuario
- `GET /api/auth/me`: retorna usuario autenticado
- `POST /api/auth/logout`: encerra sessao
- `GET /api/health`: status da API
- `GET /api/player/status`: dados da rotina do usuario autenticado

Rotas protegidas exigem header:

```text
Authorization: Bearer <token>
```

## Estrutura

- `config`: configuracoes de infraestrutura, como CORS
- `controller`: entrada HTTP da API
- `domain`: entidades persistidas no banco
- `dto`: contratos de request/response
- `exception`: tratamento centralizado de erros
- `repository`: acesso ao banco de dados
- `service`: regras e orquestracao da aplicacao

# Credix Logs

API NestJS sencilla para guardar y consultar logs en SQLite con Sequelize.

## Requisitos

- Node.js 18+
- npm

## Configuración

Copia el ejemplo de variables de entorno:

```bash
cp .env.example .env
```

| Variable | Descripción |
|---|---|
| `PORT` | Puerto HTTP (default `3000`) |
| `AUTH_TOKEN` | Token requerido en el header `Authorization` |
| `DATABASE_PATH` | Ruta del archivo SQLite |

## Arranque

```bash
npm install
npm run start:dev
```

## Railway

El `Dockerfile` compila `sqlite3` en la misma imagen Linux del runtime (evita el error de `GLIBC`).

Variables en Railway: `AUTH_TOKEN`, `PORT` (Railway suele inyectarlo), y opcionalmente `DATABASE_PATH=/data/logs.sqlite`.

Para no perder datos entre deploys, monta un volumen en `/data`.

## Endpoints

Ambos requieren el header:

```
Authorization: <AUTH_TOKEN>
```

También acepta `Authorization: Bearer <AUTH_TOKEN>`.

### Guardar log

`POST /logs/:identifier`

```bash
curl -X POST http://localhost:3000/logs/order-123 \
  -H "Authorization: credix-logs-secret" \
  -H "Content-Type: application/json" \
  -d '{"level":"info","message":"pago recibido","amount":100}'
```

### Consultar logs

`GET /logs` — todos los logs

`GET /logs?identifier=order-123` — filtrados por identificador

```bash
curl http://localhost:3000/logs \
  -H "Authorization: credix-logs-secret"
```

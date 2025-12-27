# Audi IoT Platform

Enterprise-grade Industrial IoT platform for connected vehicle fleet management with predictive maintenance and real-time analytics.

## Architecture

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Frontend  │────▶│   Nginx LB  │────▶│   FastAPI   │
│  React/TS   │     │             │     │   Backend   │
└─────────────┘     └─────────────┘     └──────┬──────┘
                                               │
                    ┌──────────────────────────┼──────────────────────────┐
                    │                          │                          │
              ┌─────▼─────┐            ┌───────▼───────┐          ┌───────▼───────┐
              │ PostgreSQL │            │     Redis     │          │     Kafka     │
              │  + Timescale│            │    Cache      │          │   Streaming   │
              └───────────┘            └───────────────┘          └───────────────┘
                                               │
                                       ┌───────▼───────┐
                                       │    Celery     │
                                       │   Workers     │
                                       └───────┬───────┘
                                               │
                                       ┌───────▼───────┐
                                       │  ML Models    │
                                       │  (Anomaly/PM) │
                                       └───────────────┘
```

## Features

- **Real-time Vehicle Telemetry**: Streaming data ingestion via Kafka
- **Predictive Maintenance**: ML-powered failure prediction
- **Anomaly Detection**: Isolation Forest for anomaly detection
- **Fleet Analytics**: Comprehensive dashboards and reporting
- **Alert Management**: Multi-channel notifications
- **Enterprise Security**: JWT auth, RBAC, rate limiting

## Quick Start

```bash
# Start all services
docker-compose up -d

# Access
# Frontend: http://localhost
# API Docs: http://localhost:8000/docs
# Grafana: http://localhost:3001
# Prometheus: http://localhost:9090
```

## Project Structure

```
audi-iot-platform/
├── backend/                 # FastAPI backend
│   ├── src/
│   │   ├── api/            # API routes
│   │   ├── core/           # Config, models
│   │   ├── middleware/     # Security middleware
│   │   ├── tasks/          # Celery tasks
│   │   ├── ingestion/      # Kafka producers/consumers
│   │   └── ml/             # ML models
│   ├── tests/
│   └── Dockerfile
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # React Query hooks
│   │   ├── store/          # Zustand stores
│   │   └── services/       # API services
│   └── Dockerfile
├── infrastructure/
│   ├── docker/             # Docker configs
│   ├── kubernetes/         # K8s manifests
│   ├── terraform/          # AWS IaC
│   └── monitoring/         # Prometheus, Grafana
├── docker-compose.yml
└── README.md
```

## Tech Stack

**Backend**: Python 3.11, FastAPI, SQLAlchemy, Celery, Kafka, Redis
**Frontend**: React 18, TypeScript, TanStack Query, Zustand, Tailwind CSS
**Database**: PostgreSQL 16, TimescaleDB, Redis 7
**ML**: scikit-learn, Isolation Forest, Gradient Boosting
**Infrastructure**: Docker, Kubernetes, Terraform, AWS
**Monitoring**: Prometheus, Grafana, OpenTelemetry, Jaeger

## API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /api/v1/vehicles` | List vehicles |
| `GET /api/v1/telemetry/vehicles/{id}/latest` | Latest telemetry |
| `GET /api/v1/alerts` | List alerts |
| `GET /api/v1/maintenance` | Maintenance records |
| `GET /api/v1/analytics/fleet` | Fleet analytics |

## Environment Variables

```env
DATABASE_URL=postgresql+asyncpg://user:pass@host:5432/db
REDIS_URL=redis://localhost:6379/0
KAFKA_BOOTSTRAP_SERVERS=localhost:9092
JWT_SECRET_KEY=your-secret-key
```

## License

Proprietary - Audi AG

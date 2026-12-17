# SupplySphere

**Procurement, Warehouse, Production Planning & Quality Management Platform**

SupplySphere is a web-based manufacturing and supply chain management demo designed to manage suppliers, inventory, procurement, production work orders, quality inspections, and finished goods dispatch.

## Features

- **Dashboard:** Overview of suppliers, inventory, purchase orders, production, quality checks, and dispatches.
- **Supplier Management:** Add and view supplier details.
- **Warehouse Inventory:** Manage raw material items, SKU, stock, and prices.
- **Purchase Orders:** Create purchase orders for suppliers and materials.
- **Goods Receipt:** Record received materials and update inventory.
- **Inventory Ledger:** Track incoming and outgoing stock movements.
- **Production Work Orders:** Create production orders with material consumption checks.
- **Quality Inspection:** Record Passed, Failed, or On Hold inspection results.
- **Finished Goods Dispatch:** Dispatch quality-approved production orders.

## Technology Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend
- Node.js
- Express.js
- REST API

### Development Tools
- Git
- GitHub
- npm

## Project Structure

```text
SupplySphere/
├── api/
│   ├── index.js
│   └── package.json
│
└── web/
    ├── app/
    │   └── page.tsx
    ├── package.json
    └── ...
```

## Installation and Setup

### 1. Clone Repository

```bash
git clone https://github.com/aniketrajpanday/SupplySphere.git
cd SupplySphere
```

### 2. Start Backend

```bash
cd api
npm install
node index.js
```

Backend runs at:

`http://localhost:5000`

### 3. Start Frontend

Open another terminal:

```bash
cd web
npm install
npm run dev
```

Frontend runs at:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| GET | `/api/dashboard` | Dashboard statistics |
| GET/POST | `/api/suppliers` | Supplier management |
| GET/POST | `/api/inventory` | Inventory management |
| GET/POST | `/api/purchase-orders` | Purchase orders |
| GET/POST | `/api/receipts` | Goods receipt |
| GET | `/api/ledger` | Inventory ledger |
| GET/POST | `/api/work-orders` | Production work orders |
| GET/POST | `/api/quality` | Quality inspections |
| GET/POST | `/api/dispatch` | Finished goods dispatch |

## Current Implementation Status

This repository contains a functional MVP demonstrating the core supply chain workflow.

**Current limitations:**
- Data is stored in memory and resets when the backend restarts.
- PostgreSQL database and Redis integration are not implemented.
- JWT authentication and role-based access control are pending.
- Advanced MRP planning and FastAPI analytics are pending.
- Automated testing, Docker, CI/CD, and cloud deployment are pending.
- Advanced batch traceability and material reservation are pending.

The project should be considered a demonstration implementation, not a complete production-ready enterprise platform.

## Future Enhancements

- PostgreSQL database integration
- Redis and background job processing
- Authentication and role-based permissions
- Advanced material requirements planning
- Production analytics and reporting
- Automated testing and CI/CD
- Docker-based deployment
- Batch traceability and audit logs

## Author

**Aniket Raj Panday**

GitHub: https://github.com/aniketrajpanday

---

*SupplySphere – Manufacturing Operations & Supply Chain Management Demo*

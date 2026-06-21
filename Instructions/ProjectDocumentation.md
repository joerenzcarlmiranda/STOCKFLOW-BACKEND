# 📦 StockFlow: Simple Inventory Management System

**StockFlow** is a robust backend-driven inventory management system designed to track products, manage categories, handle supplier relations, and log stock movements. 

---

## 🚀 Technical Stack

### Backend
* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MySQL
* **ORM:** Sequelize (Laravel Eloquent equivalent)
* **Auth:** JSON Web Tokens (JWT) & bcryptjs
* **Environment & Devops:** Docker, Docker Compose, `dotenv`

### Frontend *(Planned Future Phase)*
* **Framework:** React.js (Vite)
* **Styling:** TailwindCSS
* **Routing & State:** React Router, Axios, React Context API

---

## 📂 Project Architecture & Folder Structure

StockFlow uses an industry-standard **Layered Architecture (Repository Pattern)** to cleanly separate concerns. This is a structural shift from traditional Laravel MVC layout.

### Request Lifecycle Flow
```text
Request (e.g., POST /products) 
   ↓
routes/ (Routing Layer)
   ↓
middleware/ (Auth & Validation Guard)
   ↓
controllers/ (Request/Response Handling)
   ↓
services/ (Business Logic & Rules)
   ↓
repositories/ (Database Queries via ORM)
   ↓
models/ (Data Schema Definitions)
   ↓
Database (MySQL)
```

### Directory Tree
```text
stockflow-backend/
├── src/
│   ├── config/          # Database configuration and connection pools
│   │   └── db.js
│   ├── controllers/     # HTTP controllers (Handles req/res, passes to service)
│   │   ├── auth.controller.js
│   │   ├── category.controller.js
│   │   ├── product.controller.js
│   │   └── supplier.controller.js
│   ├── services/        # Central core logic and business rules
│   │   ├── auth.service.js
│   │   └── product.service.js
│   ├── repositories/    # Raw database operations decoupled from services
│   │   └── product.repository.js
│   ├── models/          # Sequelize schema model definitions
│   │   ├── User.js
│   │   ├── Category.js
│   │   ├── Product.js
│   │   ├── Supplier.js
│   │   └── StockMovement.js
│   ├── routes/          # API endpoint route declarations
│   │   ├── auth.routes.js
│   │   ├── category.routes.js
│   │   └── product.routes.js
│   ├── middleware/      # Auth guards, role checks, and error interceptors
│   │   ├── auth.middleware.js
│   │   └── error.middleware.js
│   ├── validators/      # Payload validation rules (express-validator)
│   │   └── product.validator.js
│   └── utils/           # Shared helper functions and global wrappers
│       └── asyncHandler.js
├── .env                 # Environment variables configuration
├── app.js               # Express application initialization
├── docker-compose.yml   # Local orchestration for infrastructure (MySQL container)
├── package.json         # Dependency manifest
└── server.js            # Node runtime server listener entry-point
```

---

## 🗄️ Database Schema & Relationships

A breakdown of database models, fields, and how their relational logic maps from Laravel Eloquent patterns over to Node.js Sequelize configurations.

### 1. `users`
Tracks authorized system users and manages system privileges.
* `id` (INT, Primary Key, Auto-increment)
* `name` (STRING)
* `email` (STRING, Unique)
* `password` (STRING, Hashed)
* `role` (ENUM: `'Admin'`, `'Staff'`)
* `created_at` / `updated_at` (TIMESTAMP)

### 2. `categories`
Groups products into organizational sectors.
* `id` (INT, Primary Key, Auto-increment)
* `name` (STRING) *(e.g., Electronics, Office Supplies, Food)*
* `created_at` / `updated_at` (TIMESTAMP)

### 3. `suppliers`
Tracks global entities providing physical inventory items.
* `id` (INT, Primary Key, Auto-increment)
* `supplier_name` (STRING)
* `contact_person` (STRING)
* `phone` (STRING)
* `address` (TEXT)
* `created_at` / `updated_at` (TIMESTAMP)

### 4. `products`
The core inventory ledger containing structural meta-data and physical balance metrics.
* `id` (INT, Primary Key, Auto-increment)
* `category_id` (INT, Foreign Key references `categories.id`)
* `supplier_id` (INT, Foreign Key references `suppliers.id`)
* `name` (STRING)
* `description` (TEXT)
* `sku` (STRING, Unique)
* `price` (DECIMAL)
* `quantity` (INT)
* `minimum_stock` (INT) *(Used for triggering Low Stock system notifications)*
* `created_at` / `updated_at` (TIMESTAMP)

### 5. `stock_movements`
The absolute physical audit log recording all item additions and extractions.
* `id` (INT, Primary Key, Auto-increment)
* `product_id` (INT, Foreign Key references `products.id`)
* `type` (ENUM: `'IN'`, `'OUT'`)
* `quantity` (INT)
* `remarks` (TEXT) *(e.g., Received items from supplier, Customer order payout)*
* `created_at` (TIMESTAMP)

### Model Mappings (Laravel Eloquent vs. Node Sequelize)

| Relationship | Laravel Mapping | Node.js Sequelize Mapping |
| :--- | :--- | :--- |
| **Category ➡️ Product** | `hasMany(Product::class)` | `Category.hasMany(Product);` |
| **Product ➡️ Category** | `belongsTo(Category::class)` | `Product.belongsTo(Category);` |
| **Supplier ➡️ Product** | `hasMany(Product::class)` | `Supplier.hasMany(Product);` |
| **Product ➡️ Supplier** | `belongsTo(Supplier::class)` | `Product.belongsTo(Supplier);` |
| **Product ➡️ StockMovement** | `hasMany(StockMovement::class)` | `Product.hasMany(StockMovement);` |

---

## 📅 12-Week Master Learning & Implementation Roadmap

### WEEK 1 — Node.js & Express Fundamentals
* **Objective:** Deeply master Express runtime mechanics, request streams, and asynchronous programming pattern structures.
* **Core Skills:**
  1. **Layered Flow:** Processing clean routing boundaries (`Routes ➡️ Controllers ➡️ Services ➡️ Repositories`).
  2. **Modules:** CommonJS pattern exports via `module.exports` and imports via `require()`.
  3. **Async Control:** Using standard `async/await` syntax instead of callback loops.
  4. **The `asyncHandler` Pattern:** Cleaning out `try/catch` boilerplate blocks using functional global wrappers:
     ```javascript
     module.exports = (fn) => (req, res, next) => {
         Promise.resolve(fn(req, res, next)).catch(next);
     };
     ```

### WEEK 2 — Database Integration via Sequelize ORM
* **Objective:** Build standard relational tables cleanly without using raw SQL scripts.
* **Laravel Parallel:** Replacing `php artisan make:model` and migrations with `sequelize-cli`.
* **Core Skills:**
  * Initializing database folders using `npx sequelize-cli init`.
  * Creating migration setups via `npx sequelize-cli model:generate`.
  * Running, verifying, and rolling back active migrations via `db:migrate` / `db:migrate:undo`.

### WEEK 3 — Authentication & Security Guards
* **Objective:** Build robust state-free authentication structures.
* **Core Skills:**
  * Hashing passwords safely inside the system database using `bcryptjs` with standard work factors (`10`).
  * Creating access tokens securely via `jsonwebtoken (JWT)`.
  * Intercepting unauthorized incoming client traffic with an `Authorization: Bearer <token>` route check middleware.

### WEEK 4 — Core Enterprise CRUD Foundations
* **Objective:** Execute isolated lifecycle routes across decoupled tables.
* **Core Skills:**
  * Building Category Management APIs.
  * Building Supplier Identity Resource paths.
  * Building Multi-variant Product schemas.
  * Implementing foundational URL query operations: `?page=1&limit=10`, sorting indicators, and name string parameters.

### WEEK 5 — Complex Relational Querying & Associations
* **Objective:** Pull complex joined tables together with minimized overhead footprints.
* **Laravel Parallel:** Swapping Eloquent's `Product::with('category')` pattern for Sequelize inclusion styles:
  ```javascript
  Product.findAll({ include: [Category] });
  ```
* **Core Skills:** Eager loading relational datasets, setting clear custom aliases, and managing complex parent-child entities.

### WEEK 6 — Schema Validation Frameworks
* **Objective:** Filter out incorrect or incomplete incoming request payloads.
* **Laravel Parallel:** Replacing `$request->validate()` rules with custom declarative `express-validator` middleware array stacks:
  ```javascript
  body("name").notEmpty().isLength({ min: 3 }).withMessage("Name requires at least 3 characters")
  ```

### WEEK 7 — Unified Central Exception Handling
* **Objective:** Catch unexpected crashes safely and hide internal logs from public-facing screens.
* **Core Skills:** Writing an error fallback engine that formats output consistently for client applications:
  ```javascript
  module.exports = (err, req, res, next) => {
      return res.status(err.status || 500).json({
          success: false,
          message: err.message || "Internal Server Error"
      });
  };
  ```

### WEEK 8 — Environment Containerization via Docker
* **Objective:** Wrap application dependencies and infrastructure parameters together so they run identically everywhere.
* **Laravel Parallel:** Moving your workflow from Laravel Sail over to native `docker-compose` engine configurations.
* **Core Skills:** Containerizing isolated environments using customized images (`mysql:8` and node production configurations).

### WEEK 9 — Advanced Monitoring & Traffic Audits
* **Objective:** Keep a comprehensive log of network requests for debugging and security.
* **Core Skills:** Integrating structural server logging plugins (`morgan`) to record traffic metrics cleanly inside monitoring dashboards (`GET /products 200 OK`).

### WEEK 10 — Production Server Security Hardening
* **Objective:** Secure HTTP request delivery paths against malicious access attempts.
* **Core Skills:** Implementing `cors` policy checks to verify trusted UI domains, and injecting security header defenses using `helmet`.

### WEEK 11 — Single-Page Interface Building (React)

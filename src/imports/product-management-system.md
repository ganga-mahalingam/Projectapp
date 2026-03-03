Build a full-stack Product Management System.

Tech Stack:
Frontend: React + TypeScript + Vite
Styling: Clean modern UI (minimal, light theme, professional look)
Backend: Node.js + Express + TypeScript
Database: PostgreSQL
ORM: Prisma (preferred) or pg
State Management: useState + useEffect (no Redux)
HTTP: Axios
Routing: React Router

---------------------------------------
FUNCTIONAL REQUIREMENTS
---------------------------------------

FRONTEND PAGES:

1. Product List Page (/)
- Table layout with columns:
  - Name
  - Price
  - Stock
  - Actions (Edit, Delete)
- Search input (search by name)
- Debounced search (500ms)
- Pagination:
  - limit = 5 per page
  - Next / Previous buttons
- Sorting:
  - Sort by price (asc/desc toggle)
- Add Product button (navigate to /add)
- Loading spinner while fetching
- Proper error message display

2. Add Product Page (/add)
- Form fields:
  - Name (required)
  - Price (required, number > 0)
  - Stock (required, number >= 0)
- Validation:
  - No empty fields
  - Price must be positive
  - Stock must be non-negative
- Submit button
- After successful creation → redirect to product list
- Show loading state while submitting

3. Edit Product Page (/edit/:id)
- Pre-fill form with existing product data
- Update product details
- Same validation as Add
- Redirect after update

4. Delete Product
- Confirmation popup modal:
  "Are you sure you want to delete this product?"
- Optimistic UI update:
  - Remove from UI immediately
  - If API fails → revert back

---------------------------------------
BACKEND REQUIREMENTS
---------------------------------------

Create REST API using Express + TypeScript.

Endpoints:

POST /products
- Create new product

GET /products
- Query params:
    - page
    - limit
    - search
    - sort (price_asc / price_desc)
- Implement:
    - Pagination (limit & offset)
    - Search by name using ILIKE
    - Sorting

PUT /products/:id
- Update product

DELETE /products/:id
- Delete product

---------------------------------------
DATABASE
---------------------------------------

PostgreSQL Table:

CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  price NUMERIC NOT NULL,
  stock INT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

---------------------------------------
ARCHITECTURE
---------------------------------------

Frontend:
- src/
  - pages/
  - components/
  - services/api.ts
  - hooks/
- Reusable Table component
- Reusable Form component
- Axios instance with baseURL
- Proper TypeScript interfaces

Backend:
- src/
  - routes/
  - controllers/
  - services/
  - db/
  - middleware/
- Centralized error handling middleware
- Validation middleware

---------------------------------------
EXTRA IMPLEMENTATIONS
---------------------------------------
- Debounced search (custom hook useDebounce)
- Loading spinner component
- Toast notifications (success/error)
- Clean code with proper folder structure
- Type-safe request & response handling
- CORS enabled
- Environment variables support

---------------------------------------
OUTPUT REQUIRED
---------------------------------------
1. Full project structure
2. Backend code
3. Frontend code
4. Database setup steps
5. How to run locally instructions
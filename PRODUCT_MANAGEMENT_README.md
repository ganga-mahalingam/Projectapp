# Product Management System

A full-stack Product Management System built with React, TypeScript, and Supabase backend.

## Features

### ✅ Product List Page (/)
- Clean table layout with Name, Price, Stock, and Actions columns
- **Search functionality** - Search products by name with 500ms debounce
- **Pagination** - 5 products per page with Previous/Next navigation
- **Sorting** - Sort by price (ascending/descending) with visual indicators
- **Loading states** - Spinner while fetching data
- **Error handling** - Toast notifications for errors

### ✅ Add Product Page (/add)
- Form with validation:
  - Name (required, non-empty)
  - Price (required, must be > 0)
  - Stock (required, must be >= 0)
- Real-time validation feedback
- Loading state while submitting
- Auto-redirect to product list after successful creation

### ✅ Edit Product Page (/edit/:id)
- Pre-filled form with existing product data
- Same validation rules as Add page
- Loading state while fetching and updating
- Auto-redirect after successful update

### ✅ Delete Product
- Confirmation dialog: "Are you sure you want to delete this product?"
- **Optimistic UI update** - Product removed immediately from UI
- If API fails, product is restored to the list
- Toast notification on success/failure

## Tech Stack

### Frontend
- **React** - UI framework
- **TypeScript** - Type safety
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Sonner** - Toast notifications
- **Lucide React** - Icons

### Backend
- **Supabase Edge Functions** - Serverless backend
- **Hono** - Web framework
- **PostgreSQL** - Database (via Supabase KV store)

## API Endpoints

All endpoints are prefixed with `/make-server-edfa748d`:

- `POST /products` - Create new product
- `GET /products?page=1&limit=5&search=query&sort=price_asc` - List products
- `GET /products/:id` - Get single product
- `PUT /products/:id` - Update product
- `DELETE /products/:id` - Delete product

## Project Structure

```
/src/app/
├── App.tsx                    # Main app with router
├── routes.tsx                 # Route configuration
├── pages/
│   ├── ProductListPage.tsx   # Product listing with search/sort/pagination
│   ├── AddProductPage.tsx    # Create new product
│   └── EditProductPage.tsx   # Edit existing product
├── components/
│   ├── LoadingSpinner.tsx    # Loading indicator
│   └── ui/                   # shadcn/ui components
├── services/
│   └── api.ts                # API client
├── hooks/
│   └── useDebounce.ts        # Debounce hook for search
└── types/
    └── product.ts            # TypeScript interfaces

/supabase/functions/server/
└── index.tsx                  # Hono server with REST API
```

## How It Works

### Data Storage
Products are stored in Supabase's key-value store with:
- Key pattern: `product:{id}`
- Auto-incrementing IDs using `product:counter`
- Full CRUD operations

### Search & Filtering
- Client searches by typing in the search box
- 500ms debounce to reduce API calls
- Server filters products by name (case-insensitive)

### Sorting
- Click the "Price" column header to toggle sort
- Three states: unsorted → ascending → descending → unsorted
- Visual indicators (↑/↓) show current sort direction

### Pagination
- Fixed 5 products per page
- Previous/Next buttons
- Displays current page and total pages
- Shows product count

### Validation
Both frontend and backend validate:
- Name must not be empty
- Price must be greater than 0
- Stock must be non-negative (>= 0)

## Usage

### Adding a Product
1. Click "Add Product" button
2. Fill in Name, Price, and Stock
3. Click "Create Product"
4. You'll be redirected to the product list

### Editing a Product
1. Click the edit (pencil) icon next to a product
2. Modify the fields
3. Click "Update Product"
4. You'll be redirected to the product list

### Deleting a Product
1. Click the delete (trash) icon next to a product
2. Confirm deletion in the dialog
3. Product is removed immediately (optimistically)
4. If deletion fails, product is restored

### Searching Products
1. Type in the search box
2. Results update automatically after 500ms
3. Clear the search to see all products

### Sorting by Price
1. Click the "Price" column header
2. Click again to toggle between ascending/descending
3. Click a third time to remove sorting

## Development

The application is fully functional and ready to use. All features from the specification have been implemented including:
- ✅ Debounced search
- ✅ Pagination (5 per page)
- ✅ Sorting (price asc/desc)
- ✅ Form validation
- ✅ Loading states
- ✅ Error handling
- ✅ Toast notifications
- ✅ Optimistic UI updates
- ✅ Clean, modern UI

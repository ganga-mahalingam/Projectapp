import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-edfa748d/health", (c) => {
  return c.json({ status: "ok" });
});

// Product type definition
interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  created_at: string;
}

// Helper to get next product ID
async function getNextProductId(): Promise<number> {
  const counter = await kv.get("product:counter");
  const nextId = counter ? counter + 1 : 1;
  await kv.set("product:counter", nextId);
  return nextId;
}

// CREATE - POST /make-server-edfa748d/products
app.post("/make-server-edfa748d/products", async (c) => {
  try {
    const body = await c.req.json();
    const { name, price, stock } = body;

    // Validation
    if (!name || name.trim() === "") {
      return c.json({ error: "Name is required" }, 400);
    }
    if (price === undefined || price === null || price <= 0) {
      return c.json({ error: "Price must be greater than 0" }, 400);
    }
    if (stock === undefined || stock === null || stock < 0) {
      return c.json({ error: "Stock must be non-negative" }, 400);
    }

    const id = await getNextProductId();
    const product: Product = {
      id,
      name: name.trim(),
      price: Number(price),
      stock: Number(stock),
      created_at: new Date().toISOString(),
    };

    await kv.set(`product:${id}`, product);
    console.log(`Product created: ${id}`);
    return c.json(product, 201);
  } catch (error) {
    console.error("Error creating product:", error);
    return c.json({ error: "Failed to create product" }, 500);
  }
});

// READ - GET /make-server-edfa748d/products
app.get("/make-server-edfa748d/products", async (c) => {
  try {
    const page = Number(c.req.query("page")) || 1;
    const limit = Number(c.req.query("limit")) || 5;
    const search = c.req.query("search") || "";
    const sort = c.req.query("sort") || "";

    // Get all products
    const productData = await kv.getByPrefix("product:");
    let products: Product[] = productData.filter((p) => p && p.id !== undefined);

    // Apply search filter
    if (search) {
      const searchLower = search.toLowerCase();
      products = products.filter((p) =>
        p.name.toLowerCase().includes(searchLower)
      );
    }

    // Apply sorting
    if (sort === "price_asc") {
      products.sort((a, b) => a.price - b.price);
    } else if (sort === "price_desc") {
      products.sort((a, b) => b.price - a.price);
    } else {
      // Default sort by id descending (newest first)
      products.sort((a, b) => b.id - a.id);
    }

    // Calculate pagination
    const total = products.length;
    const totalPages = Math.ceil(total / limit);
    const offset = (page - 1) * limit;
    const paginatedProducts = products.slice(offset, offset + limit);

    return c.json({
      products: paginatedProducts,
      pagination: {
        page,
        limit,
        total,
        totalPages,
      },
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return c.json({ error: "Failed to fetch products" }, 500);
  }
});

// GET single product by ID
app.get("/make-server-edfa748d/products/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const product = await kv.get(`product:${id}`);
    
    if (!product) {
      return c.json({ error: "Product not found" }, 404);
    }
    
    return c.json(product);
  } catch (error) {
    console.error("Error fetching product:", error);
    return c.json({ error: "Failed to fetch product" }, 500);
  }
});

// UPDATE - PUT /make-server-edfa748d/products/:id
app.put("/make-server-edfa748d/products/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const body = await c.req.json();
    const { name, price, stock } = body;

    // Check if product exists
    const existingProduct = await kv.get(`product:${id}`);
    if (!existingProduct) {
      return c.json({ error: "Product not found" }, 404);
    }

    // Validation
    if (!name || name.trim() === "") {
      return c.json({ error: "Name is required" }, 400);
    }
    if (price === undefined || price === null || price <= 0) {
      return c.json({ error: "Price must be greater than 0" }, 400);
    }
    if (stock === undefined || stock === null || stock < 0) {
      return c.json({ error: "Stock must be non-negative" }, 400);
    }

    const updatedProduct: Product = {
      ...existingProduct,
      name: name.trim(),
      price: Number(price),
      stock: Number(stock),
    };

    await kv.set(`product:${id}`, updatedProduct);
    console.log(`Product updated: ${id}`);
    return c.json(updatedProduct);
  } catch (error) {
    console.error("Error updating product:", error);
    return c.json({ error: "Failed to update product" }, 500);
  }
});

// DELETE - DELETE /make-server-edfa748d/products/:id
app.delete("/make-server-edfa748d/products/:id", async (c) => {
  try {
    const id = c.req.param("id");

    // Check if product exists
    const existingProduct = await kv.get(`product:${id}`);
    if (!existingProduct) {
      return c.json({ error: "Product not found" }, 404);
    }

    await kv.del(`product:${id}`);
    console.log(`Product deleted: ${id}`);
    return c.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("Error deleting product:", error);
    return c.json({ error: "Failed to delete product" }, 500);
  }
});

Deno.serve(app.fetch);
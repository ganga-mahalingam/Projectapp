import { productApi } from '../services/api';

export async function initSampleData() {
  try {
    // Check if we already have products
    const response = await productApi.getProducts({ page: 1, limit: 1 });
    
    // If we already have products, don't add samples
    if (response.products.length > 0) {
      return;
    }

    // Add sample products
    const sampleProducts = [
      { name: 'Laptop Pro', price: 1299.99, stock: 15 },
      { name: 'Wireless Mouse', price: 29.99, stock: 50 },
      { name: 'Mechanical Keyboard', price: 89.99, stock: 30 },
      { name: 'USB-C Cable', price: 12.99, stock: 100 },
      { name: '27" Monitor', price: 349.99, stock: 20 },
      { name: 'Webcam HD', price: 79.99, stock: 25 },
      { name: 'Desk Lamp', price: 39.99, stock: 40 },
    ];

    for (const product of sampleProducts) {
      await productApi.createProduct(product);
    }

    console.log('Sample products added successfully');
  } catch (error) {
    console.error('Error initializing sample data:', error);
  }
}

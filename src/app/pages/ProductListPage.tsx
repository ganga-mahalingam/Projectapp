import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { productApi } from '../services/api';
import type { Product } from '../types/product';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { useDebounce } from '../hooks/useDebounce';
import { initSampleData } from '../utils/initSampleData';
import { toast } from 'sonner';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../components/ui/alert-dialog';
import { Pencil, Trash2, ArrowUpDown } from 'lucide-react';

export function ProductListPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<'price_asc' | 'price_desc' | ''>('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [initialized, setInitialized] = useState(false);
  
  const debouncedSearch = useDebounce(search, 500);

  const limit = 5;

  // Initialize sample data once on mount
  useEffect(() => {
    const init = async () => {
      await initSampleData();
      setInitialized(true);
    };
    init();
  }, []);

  // Fetch products when dependencies change
  useEffect(() => {
    if (initialized) {
      fetchProducts();
    }
  }, [initialized, page, debouncedSearch, sort]);

  async function fetchProducts() {
    try {
      setLoading(true);
      const response = await productApi.getProducts({
        page,
        limit,
        search: debouncedSearch,
        sort,
      });
      setProducts(response.products);
      setTotalPages(response.pagination.totalPages);
      setTotal(response.pagination.total);
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error(error instanceof Error ? error.message : 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  }

  function handleDeleteClick(product: Product) {
    setProductToDelete(product);
    setDeleteDialogOpen(true);
  }

  async function handleDeleteConfirm() {
    if (!productToDelete) return;

    // Optimistic update
    const originalProducts = [...products];
    setProducts(products.filter(p => p.id !== productToDelete.id));
    setDeleteDialogOpen(false);

    try {
      await productApi.deleteProduct(productToDelete.id);
      toast.success('Product deleted successfully');
      // Refresh the list to update pagination
      fetchProducts();
    } catch (error) {
      // Revert on error
      setProducts(originalProducts);
      console.error('Error deleting product:', error);
      toast.error(error instanceof Error ? error.message : 'Failed to delete product');
    } finally {
      setProductToDelete(null);
    }
  }

  function toggleSort() {
    if (sort === '') {
      setSort('price_asc');
    } else if (sort === 'price_asc') {
      setSort('price_desc');
    } else {
      setSort('');
    }
    setPage(1); // Reset to first page when sorting changes
  }

  function handleSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    setSearch(e.target.value);
    setPage(1); // Reset to first page when search changes
  }

  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Product Management</h1>
        <p className="text-gray-600">Manage your product inventory</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border p-6">
        {/* Header with search and add button */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <Input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={handleSearchChange}
            className="flex-1"
          />
          <Link to="/add">
            <Button>Add Product</Button>
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : products.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            {search ? 'No products found matching your search.' : 'No products yet. Add your first product!'}
          </div>
        ) : (
          <>
            <div className="rounded-md border mb-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>
                      <button
                        onClick={toggleSort}
                        className="flex items-center gap-1 hover:text-gray-900"
                      >
                        Price
                        <ArrowUpDown className="h-4 w-4" />
                        {sort === 'price_asc' && <span className="text-xs">↑</span>}
                        {sort === 'price_desc' && <span className="text-xs">↓</span>}
                      </button>
                    </TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {products.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell className="font-medium">{product.name}</TableCell>
                      <TableCell>${product.price.toFixed(2)}</TableCell>
                      <TableCell>{product.stock}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Link to={`/edit/${product.id}`}>
                            <Button variant="ghost" size="sm">
                              <Pencil className="h-4 w-4" />
                            </Button>
                          </Link>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteClick(product)}
                          >
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Showing {products.length} of {total} products
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setPage(p => p - 1)}
                  disabled={page === 1}
                >
                  Previous
                </Button>
                <div className="flex items-center px-4">
                  Page {page} of {totalPages || 1}
                </div>
                <Button
                  variant="outline"
                  onClick={() => setPage(p => p + 1)}
                  disabled={page >= totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{productToDelete?.name}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setProductToDelete(null)}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
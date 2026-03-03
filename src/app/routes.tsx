import { createBrowserRouter } from 'react-router';
import { ProductListPage } from './pages/ProductListPage';
import { AddProductPage } from './pages/AddProductPage';
import { EditProductPage } from './pages/EditProductPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: ProductListPage,
  },
  {
    path: '/add',
    Component: AddProductPage,
  },
  {
    path: '/edit/:id',
    Component: EditProductPage,
  },
]);

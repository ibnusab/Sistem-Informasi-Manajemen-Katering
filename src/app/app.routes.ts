import { Routes } from '@angular/router';
import { authGuard, adminGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then(m => m.Home)
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register').then(m => m.RegisterComponent)
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () => import('./features/profile/profile').then(m => m.ProfileComponent)
  },
  {
    path: 'menu',
    loadComponent: () => import('./features/menu/menu-list').then(m => m.MenuListComponent)
  },
  {
    path: 'cart',
    loadComponent: () => import('./features/cart/cart').then(m => m.CartComponent)
  },
  {
    path: 'checkout',
    canActivate: [authGuard],
    loadComponent: () => import('./features/checkout/checkout').then(m => m.CheckoutComponent)
  },
  {
    path: 'orders',
    canActivate: [authGuard],
    loadComponent: () => import('./features/orders/order-history').then(m => m.OrderHistoryComponent)
  },
  {
    path: 'docs',
    loadComponent: () => import('./features/docs/docs').then(m => m.DocsComponent)
  },
  {
    path: 'admin/dashboard',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/dashboard/admin-dashboard').then(m => m.AdminDashboardComponent)
  },
  {
    path: 'admin/menus',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/menu-management/menu-management').then(m => m.MenuManagementComponent)
  },
  {
    path: 'admin/categories',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/category-management/category-management').then(m => m.CategoryManagementComponent)
  },
  {
    path: 'admin/customers',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/customer-management/customer-management').then(m => m.CustomerManagementComponent)
  },
  {
    path: 'admin/orders',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/order-management/order-management').then(m => m.OrderManagementComponent)
  },
  {
    path: 'admin/payments',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/payment-management/payment-management').then(m => m.PaymentManagementComponent)
  },
  {
    path: 'admin/reports',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/reports/reports').then(m => m.ReportsComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];

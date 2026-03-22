import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./shared/layouts/main-layout.component').then(m => m.MainLayoutComponent),
    children: [
      { path: '', loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent) },
      { path: 'products', loadComponent: () => import('./features/products/product-list/product-list.component').then(m => m.ProductListComponent) },
      { path: 'products/:id', loadComponent: () => import('./features/products/product-detail/product-detail.component').then(m => m.ProductDetailComponent) },
      { 
        path: 'blogs', 
        loadComponent: () => import('./features/blogs/blog-list/blog-list.component').then(m => m.BlogListComponent),
        children: [
            { path: ':id', loadComponent: () => import('./features/blogs/post-list/post-list.component').then(m => m.PostListComponent) },
        ]
      },
      { path: 'posts/:id', loadComponent: () => import('./features/blogs/post-detail/post-detail.component').then(m => m.PostDetailComponent) },
      { path: 'cart', loadComponent: () => import('./features/cart/cart.component').then(m => m.CartComponent) },
      { path: 'checkout', loadComponent: () => import('./features/checkout/checkout.component').then(m => m.CheckoutComponent) },
      { 
        path: 'profile', 
        loadComponent: () => import('./features/profile/profile.component').then(m => m.ProfileComponent),
        children: [
          { path: '', loadComponent: () => import('./features/profile/profile-overview/profile-overview.component').then(m => m.ProfileOverviewComponent) },
          { path: 'edit', loadComponent: () => import('./features/profile/edit-profile/edit-profile.component').then(m => m.EditProfileComponent) },
          { path: 'security', loadComponent: () => import('./features/profile/change-password/change-password.component').then(m => m.ChangePasswordComponent) },
          { path: 'wishlist', loadComponent: () => import('./features/profile/wishlist/wishlist.component').then(m => m.WishlistComponent) },
          { path: 'addresses', loadComponent: () => import('./features/profile/addresses/addresses.component').then(m => m.AddressesComponent) },
        ]
      },
      { path: 'orders', loadComponent: () => import('./features/orders/orders.component').then(m => m.OrdersComponent) },
      { path: 'login', loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent) },
      { path: 'register', loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent) },
    ]
  },
  {
    path: 'admin',
    canActivate: [authGuard],
    data: { roles: ['Admin'] },
    loadComponent: () => import('./features/admin/admin-layout.component').then(m => m.AdminLayoutComponent), 
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./features/admin/admin-dashboard.component').then(m => m.AdminDashboardComponent) },
      { path: 'products', loadComponent: () => import('./features/admin/product-management.component').then(m => m.ProductManagementComponent) },
      { path: 'orders', loadComponent: () => import('./features/admin/order-management.component').then(m => m.OrderManagementComponent) },
      { path: 'reviews', loadComponent: () => import('./features/admin/review-management.component').then(m => m.ReviewManagementComponent) },
      { path: 'users', loadComponent: () => import('./features/admin/user-list.component').then(m => m.UserListComponent) },
      { path: 'users/:id', loadComponent: () => import('./features/admin/user-detail.component').then(m => m.UserDetailComponent) },
      { path: 'customers', loadComponent: () => import('./features/admin/customer-list.component').then(m => m.CustomerListComponent) },
      { path: 'settings', loadComponent: () => import('./features/admin/settings-management.component').then(m => m.SettingsManagementComponent) },
    ]
  },
  {
    path: 'marketing',
    canActivate: [authGuard],
    data: { roles: ['Marketing', 'Admin'] },
    loadComponent: () => import('./features/marketing/marketing-layout.component').then(m => m.MarketingLayoutComponent),
    children: [
        { path: '', redirectTo: 'blogs', pathMatch: 'full' },
        { path: 'blogs', loadComponent: () => import('./features/marketing/blog-management.component').then(m => m.BlogManagementComponent) },
        { path: 'posts', loadComponent: () => import('./features/marketing/post-management.component').then(m => m.PostManagementComponent) },
        { path: 'sliders', loadComponent: () => import('./features/marketing/slider-management.component').then(m => m.SliderManagementComponent) },
    ]
  },
  { path: '**', redirectTo: '' }
];

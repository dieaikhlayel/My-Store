import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Importing the main components for routing
import { CartComponent } from './components/cart/cart.component';
import { ConfirmationComponent } from './components/confirmation/confirmation.component';
import { ProductItemDetailComponent } from './components/product-item-detail/product-item-detail.component';
import { ProductListComponent } from './components/product-list/product-list.component';

// Define all routes in the application
const routes: Routes = [
  // Default route, shows the list of products
  { path: '', component: ProductListComponent },

  // Route for the shopping cart page
  { path: 'cart', component: CartComponent },

  // Route for individual product details using dynamic id
  { path: 'products/:id', component: ProductItemDetailComponent },

  // Route for the order confirmation page
  { path: 'confirmation', component: ConfirmationComponent },

  // Catch-all route: redirect to home if URL doesn't match any route
  { path: '**', redirectTo: '' },
];

@NgModule({
  // Configure router with the routes and set up root-level routing
  imports: [RouterModule.forRoot(routes)],

  // Export RouterModule so it can be used throughout the app
  exports: [RouterModule],
})
export class AppRoutingModule {}

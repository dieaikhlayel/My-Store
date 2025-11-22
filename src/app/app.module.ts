import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser'; // Needed to run Angular in the browser
import { HttpClientModule } from '@angular/common/http';   // Provides HTTP services for API calls
import { FormsModule } from '@angular/forms';              // Provides template-driven forms functionality

import { AppRoutingModule } from './app-routing.module';  // Routing configuration for the app
import { AppComponent } from './app.component';           // Root component
import { ProductListComponent } from './components/product-list/product-list.component'; // Displays list of products
import { CartComponent } from './components/cart/cart.component';                        // Shopping cart component
import { ConfirmationComponent } from './components/confirmation/confirmation.component'; // Order confirmation page
import { ProductItemComponent } from './components/product-item/product-item.component'; // Individual product card
import { ProductItemDetailComponent } from './components/product-item-detail/product-item-detail.component'; // Product detail view
import { NavigationComponent } from './components/navigation/navigation.component';       // Site navigation/header

@NgModule({
  // Declare all the components that belong to this module
  declarations: [
    AppComponent,
    ProductListComponent,
    CartComponent,
    ConfirmationComponent,
    ProductItemComponent,
    ProductItemDetailComponent,
    NavigationComponent,
  ],
  // Import other Angular modules that this app depends on
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule
  ],
  // Services can be added here if needed (dependency injection)
  providers: [],
  // Root component that Angular should bootstrap when starting the app
  bootstrap: [AppComponent],
})
export class AppModule {}

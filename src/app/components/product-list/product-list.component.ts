import { Component, OnInit, Output } from '@angular/core';
import { ProductService } from 'src/app/services/product.service';

// Define the shape of a product object
export type products = {
  id: number;          // Unique ID for the product
  name: string;        // Product name
  price: number;       // Product price
  url: string;         // Image URL for the product
  description: string; // Product description
  quantity?: number;   // Optional quantity property (for cart)
};

@Component({
  selector: 'app-product-list',                // HTML tag for this component
  templateUrl: './product-list.component.html', // Path to the template file
  styleUrls: ['./product-list.component.css'],  // Path to component-specific styles
})
export class ProductListComponent implements OnInit {
  @Output() products: products[] = []; // Array to hold all products fetched from the service

  constructor(private productService: ProductService) {} // Inject ProductService to fetch products

  // Lifecycle hook: runs after component initializes
  ngOnInit(): void {
    // Fetch products from ProductService
    this.productService.getProducts().subscribe((data) => {
      this.products = data; // Assign the fetched products to the component variable
    });
  }
}

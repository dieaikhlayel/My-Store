import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { products } from '../product-list/product-list.component';
import { ProductService } from 'src/app/services/product.service';
import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-product-item-detail',                // HTML tag for this component
  templateUrl: './product-item-detail.component.html', // Path to the template file
  styleUrls: ['./product-item-detail.component.css'],  // Path to component-specific CSS
})
export class ProductItemDetailComponent implements OnInit {
  product!: products;         // Product to display
  id!: number;                // Product ID extracted from route
  selectQuantity: number = 1; // Default quantity selected
  productAdded: boolean = false; // Flag to show "added to cart" message

  constructor(
    private route: ActivatedRoute,       // To get the product ID from the URL
    private productService: ProductService, // To fetch products from the JSON/data source
    private cartService: CartService      // To add products to the cart
  ) {}

  // Lifecycle hook: runs when component initializes
  ngOnInit(): void {
    // Subscribe to route parameters to get the product ID
    this.route.params.subscribe((params) => {
      this.id = parseInt(params['id']);
    });

    // Fetch all products and find the one that matches the ID
    this.productService.getProducts().subscribe((data) => {
      this.product = data.filter(
        (product: products) => product.id === this.id
      )[0];
    });
  }

  // Add the product to the cart with the selected quantity
  handleAddToCart() {
    this.cartService.addToCart(this.product, this.selectQuantity); // Add product to cart
    this.productAdded = true;                                      // Show "added" message

    // Automatically hide the "added" message after 1.5 seconds
    setTimeout(() => {
      this.productAdded = false;
    }, 1500);
  }
}

import { Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { cart } from '../../services/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',                // HTML tag for this component
  templateUrl: './cart.component.html', // Template file
  styleUrls: ['./cart.component.css'],  // CSS styles for this component
})
export class CartComponent implements OnInit {
  cart: cart[] = [];      // Stores products currently in the cart
  total: number = 0;      // Total price of all items
  value!: number;         // Another variable to track cart value

  // Form fields for checkout
  name!: string;
  address!: string;
  card!: number;

  isNumber!: boolean;     // Flag to validate numeric input

  constructor(private cartService: CartService, private router: Router) {}

  // Lifecycle hook: runs when component initializes
  ngOnInit(): void {
    // Get all products from the cart service
    this.cart = this.cartService.getProducts();

    // Initialize total and value with the current cart value
    this.total = this.cartService.value;
    this.value = this.cartService.value;
  }

  // Update quantities in the cart and refresh total value
  handleUpdateQuantity() {
    this.cartService.updateQuantity();
    this.total = this.cartService.value;
  }

  // Handle checkout submission
  handleSubmit() {
    this.cartService.name = this.name;   // Save user name in service
    this.router.navigate(['/confirmation']); // Navigate to confirmation page
  }

  // Remove a product from the cart
  handleRemove(product: any) {
    this.cart.splice(this.cart.indexOf(product), 1); // Remove the item locally
    this.cartService.updateQuantity();              // Update cart totals
    this.total = this.cartService.value;           // Refresh total
  }

  // Validate numeric input (for quantity or card)
  ngOnChanges(input: number): void {
    if (isNaN(input)) {
      this.isNumber = false; // Input is not a number
    } else {
      this.isNumber = true;  // Input is a valid number
    }
  }
}

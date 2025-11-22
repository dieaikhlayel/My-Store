import { Component, OnInit } from '@angular/core';
import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-confirmation',                // HTML tag for this component
  templateUrl: './confirmation.component.html', // Template file
  styleUrls: ['./confirmation.component.css'],  // Styles for this component
})
export class ConfirmationComponent implements OnInit {
  name!: string;  // Customer name retrieved from the cart service
  value!: number; // Total value of the order

  constructor(private cartService: CartService) {} // Inject CartService to access cart data

  // Lifecycle hook: runs when component initializes
  ngOnInit(): void {
    // Retrieve user name and total cart value from the service
    this.name = this.cartService.name;
    this.value = this.cartService.value;

    // Clear the cart now that the order is confirmed
    this.cartService.clearCart();
  }
}

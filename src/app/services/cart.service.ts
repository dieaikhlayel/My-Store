import { Injectable } from '@angular/core';
import { products } from '../components/product-list/product-list.component';

// Define a type for items in the cart
export type cart = {
  product: products; // The actual product object
  quantity: number;  // How many of this product are in the cart
};

@Injectable({
  providedIn: 'root', // Make this service available app-wide
})
export class CartService {
  cart: cart[] = []; // Array to store all items in the cart
  value: number = 0; // Total value of all items in the cart
  name!: string;     // Optional property (can be used for user or cart name)

  constructor() {}

  // Add a product to the cart or update its quantity if it already exists
  addToCart(product: products, quantity: number) {
    // Check if the product already exists in the cart
    let index = this.cart.findIndex((cartItem) => cartItem.product.id === product.id);

    if (index >= 0) {
      // If it exists, increase the quantity
      this.cart[index].quantity += Number(quantity);
    } else {
      // If not, add as a new item
      this.cart.push({
        product,
        quantity: Number(quantity),
      });
    }

    // Update the total value after adding
    this.updateQuantity();
  }

  // Calculate the total value of the cart and alert if any quantity is 0
  updateQuantity() {
    let value = 0;

    for (let cartItem of this.cart) {
      value += cartItem.product.price * cartItem.quantity;

      // Warn the user if quantity is set to 0
      if (cartItem.quantity === 0) {
        alert(
          `If the amount is set to 0, the "${cartItem.product.name}" item will be removed from your cart!`
        );
      }
    }

    // Round total value to 2 decimal places
    this.value = Math.round(value * 100) / 100;
  }

  // Return all products in the cart that have a quantity greater than 0
  getProducts() {
    this.cart = this.cart.filter((cartItem) => cartItem.quantity > 0);
    return this.cart;
  }

  // Clear the entire cart
  clearCart() {
    this.cart = [];
    return this.cart;
  }
}

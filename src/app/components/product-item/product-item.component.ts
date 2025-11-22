import { Component, OnInit, Input } from '@angular/core';
import { products } from '../product-list/product-list.component';
import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-product-item',                // HTML tag for this component
  templateUrl: './product-item.component.html', // Path to the component template
  styleUrls: ['./product-item.component.css'],  // Path to the component-specific CSS
})
export class ProductItemComponent implements OnInit {
  @Input() product!: products;       // Product data passed from parent component
  selectQuantity: number = 1;        // Default selected quantity for the product
  productAdded: boolean = false;     // Flag to show a "product added" message

  constructor(private cartService: CartService) {} // Inject CartService to add products to cart

  ngOnInit(): void {
    // Currently empty; lifecycle hook can be used for initialization if needed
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

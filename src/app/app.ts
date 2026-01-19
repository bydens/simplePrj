import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService } from './cart.service';
import { Product } from './models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private cartService = inject(CartService);
  
  cartItems = this.cartService.items;
  totalItems = this.cartService.totalItems;
  totalPrice = this.cartService.totalPrice;

  products = signal<Product[]>([
    {
      id: 1,
      name: 'Minimalist Sneakers',
      price: 89.99,
      description: 'Clean white sneakers for everyday comfort.',
      image: 'sneakers.png'
    },
    {
      id: 2,
      name: 'Smart Watch Pro',
      price: 199.99,
      description: 'Advanced features for your active lifestyle.',
      image: 'watch.png'
    },
    {
      id: 3,
      name: 'Premium Headphones',
      price: 299.99,
      description: 'Superior sound quality and noise cancellation.',
      image: 'headphones.png'
    }
  ]);

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }

  removeFromCart(id: number) {
    this.cartService.removeFromCart(id);
  }

  updateQuantity(id: number, quantity: number) {
    this.cartService.updateQuantity(id, quantity);
  }
}

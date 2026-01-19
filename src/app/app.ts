import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService } from './cart.service';
import { Product } from './models';
import { DataService } from './data.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private cartService = inject(CartService);
  private dataService = inject(DataService);

  cartItems = this.cartService.items;
  totalItems = this.cartService.totalItems;
  totalPrice = this.cartService.totalPrice;

  // products = signal<Product[]>(this.dataService.getProducts());
  products = toSignal<Product[] | null>(this.dataService.getAllProducts(), { initialValue: null });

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

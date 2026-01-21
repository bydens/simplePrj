import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService } from './cart.service';
import { Product } from './models';
// import { DataService } from './data.service';
// import { toSignal } from '@angular/core/rxjs-interop';
import { ProductsStore } from './store/products-store';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  providers: [ProductsStore],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private cartService = inject(CartService);
  // private dataService = inject(DataService);
  private productsStore = inject(ProductsStore);

  cartItems = this.cartService.items;
  totalItems = this.cartService.totalItems;
  totalPrice = this.cartService.totalPrice;

  // products = signal<Product[]>(this.dataService.getProducts());
  // products = toSignal<Product[] | null>(this.dataService.getAllProducts(), { initialValue: null });

  products = this.productsStore.products;
  isLoading = this.productsStore.isLoading;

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

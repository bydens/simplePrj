import { Injectable } from '@angular/core';
import { Product } from './models';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  constructor(private http: HttpClient) {}
  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>('https://fakestoreapi.com/products');
  }
  getProducts(): Product[] {
    return [
      {
        id: 1,
        title: 'Minimalist Sneakers',
        price: 89.99,
        description: 'Clean white sneakers for everyday comfort.',
        image: 'sneakers.png',
      },
      {
        id: 2,
        title: 'Smart Watch Pro',
        price: 199.99,
        description: 'Advanced features for your active lifestyle.',
        image: 'watch.png',
      },
      {
        id: 3,
        title: 'Premium Headphones',
        price: 299.99,
        description: 'Superior sound quality and noise cancellation.',
        image: 'headphones.png',
      },
    ];
  }
}

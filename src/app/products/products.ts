 import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Product {
  name: string;
  price: number;
  available: boolean;
  category: string;
}

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class Products {
  selectedCategory: string = 'All';

  products: Product[] = [
    { name: 'BROOKS - Black', price: 9.99, available: true, category: 'RUNNING SHOES' },
    { name: 'HOKA', price: 12.99, available: true, category: 'RUNNING SHOES' },
    { name: 'NIKE - White', price: 8.99, available: true, category: 'RUNNING SHOES' },
    { name: 'ADIDAS - White', price: 8.99, available: false, category: 'SPORTS SHOES' },
    { name: 'PUMA', price: 15.99, available: true, category: 'SPORTS SHOES' },
    { name: 'NEW BALANCE', price: 15.99, available: true, category: 'SPORTS SHOES' }
  ];

  cart: Product[] = [];

  addToCart(product: Product) {
    this.cart.push(product);
  }

  removeFromCart(index: number) {
    this.cart.splice(index, 1);
  }

  get total(): number {
    return this.cart.reduce((sum, item) => sum + item.price, 0);
  }

  get filteredProducts(): Product[] {
    if (this.selectedCategory === 'All') {
      return this.products;
    }
    return this.products.filter(
      product => product.category === this.selectedCategory
    );
  }
}
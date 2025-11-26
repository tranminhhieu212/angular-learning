import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
}

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  inStock: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private usersSubject = new BehaviorSubject<User[]>([
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'admin' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'user' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'user' },
    { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'guest' }
  ]);

  private productsSubject = new BehaviorSubject<Product[]>([
    { id: 1, name: 'Laptop', price: 999.99, category: 'Electronics', inStock: true },
    { id: 2, name: 'Headphones', price: 149.99, category: 'Electronics', inStock: true },
    { id: 3, name: 'Coffee Mug', price: 12.99, category: 'Kitchen', inStock: false },
    { id: 4, name: 'Notebook', price: 5.99, category: 'Office', inStock: true },
    { id: 5, name: 'Desk Lamp', price: 34.99, category: 'Office', inStock: true }
  ]);

  users$ = this.usersSubject.asObservable();
  products$ = this.productsSubject.asObservable();

  constructor() { }

  // User methods
  getUsers(): Observable<User[]> {
    return this.users$;
  }

  getUserById(id: number): Observable<User | undefined> {
    const user = this.usersSubject.getValue().find(u => u.id === id);
    return of(user).pipe(delay(300));
  }

  addUser(user: Omit<User, 'id'>): void {
    const users = this.usersSubject.getValue();
    const newId = Math.max(...users.map(u => u.id), 0) + 1;
    this.usersSubject.next([...users, { ...user, id: newId }]);
  }

  updateUser(id: number, updates: Partial<User>): void {
    const users = this.usersSubject.getValue();
    const index = users.findIndex(u => u.id === id);
    if (index !== -1) {
      users[index] = { ...users[index], ...updates };
      this.usersSubject.next([...users]);
    }
  }

  deleteUser(id: number): void {
    const users = this.usersSubject.getValue().filter(u => u.id !== id);
    this.usersSubject.next(users);
  }

  // Product methods
  getProducts(): Observable<Product[]> {
    return this.products$;
  }

  getProductById(id: number): Observable<Product | undefined> {
    const product = this.productsSubject.getValue().find(p => p.id === id);
    return of(product).pipe(delay(300));
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    const products = this.productsSubject.getValue().filter(p => p.category === category);
    return of(products).pipe(delay(200));
  }

  addProduct(product: Omit<Product, 'id'>): void {
    const products = this.productsSubject.getValue();
    const newId = Math.max(...products.map(p => p.id), 0) + 1;
    this.productsSubject.next([...products, { ...product, id: newId }]);
  }

  updateProduct(id: number, updates: Partial<Product>): void {
    const products = this.productsSubject.getValue();
    const index = products.findIndex(p => p.id === id);
    if (index !== -1) {
      products[index] = { ...products[index], ...updates };
      this.productsSubject.next([...products]);
    }
  }

  deleteProduct(id: number): void {
    const products = this.productsSubject.getValue().filter(p => p.id !== id);
    this.productsSubject.next(products);
  }

  // Utility methods
  getCategories(): string[] {
    const products = this.productsSubject.getValue();
    return [...new Set(products.map(p => p.category))];
  }

  searchProducts(term: string): Observable<Product[]> {
    const products = this.productsSubject.getValue().filter(p =>
      p.name.toLowerCase().includes(term.toLowerCase()) ||
      p.category.toLowerCase().includes(term.toLowerCase())
    );
    return of(products).pipe(delay(300));
  }
}

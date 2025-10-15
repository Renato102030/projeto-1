import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CartItem, Order } from '../models/cart.model';
import { Product } from '../models/product.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItemsSubject: BehaviorSubject<CartItem[]>;
  public cartItems: Observable<CartItem[]>;

  constructor(private authService: AuthService) {
    const storedCart = localStorage.getItem('cart');
    this.cartItemsSubject = new BehaviorSubject<CartItem[]>(
      storedCart ? JSON.parse(storedCart) : []
    );
    this.cartItems = this.cartItemsSubject.asObservable();
  }

  getCartItems(): CartItem[] {
    return this.cartItemsSubject.value;
  }

  addToCart(product: Product, quantity: number = 1): void {
    const currentCart = [...this.cartItemsSubject.value];
    const existingItem = currentCart.find(item => item.product.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      currentCart.push({ product, quantity });
    }

    this.saveCart(currentCart);
    this.cartItemsSubject.next(currentCart);
  }

  removeFromCart(productId: string): void {
    const currentCart = this.cartItemsSubject.value.filter(
      item => item.product.id !== productId
    );
    this.saveCart(currentCart);
    this.cartItemsSubject.next(currentCart);
  }

  updateQuantity(productId: string, quantity: number): void {
    const currentCart = this.cartItemsSubject.value.map(item => {
      if (item.product.id === productId) {
        return { ...item, quantity };
      }
      return item;
    });
    this.saveCart(currentCart);
    this.cartItemsSubject.next(currentCart);
  }

  clearCart(): void {
    this.saveCart([]);
    this.cartItemsSubject.next([]);
  }

  getTotal(): number {
    return this.cartItemsSubject.value.reduce(
      (total, item) => total + (item.product.price * item.quantity),
      0
    );
  }

  getItemCount(): number {
    return this.cartItemsSubject.value.reduce(
      (count, item) => count + item.quantity,
      0
    );
  }

  createOrder(): Order | null {
    const currentUser = this.authService.currentUserValue;
    if (!currentUser) {
      return null;
    }

    const order: Order = {
      id: Date.now().toString(),
      userId: currentUser.id,
      userEmail: currentUser.email,
      items: [...this.cartItemsSubject.value],
      total: this.getTotal(),
      status: 'em_separacao',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    // Salvar pedido
    const orders = this.getOrders();
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Limpar carrinho
    this.clearCart();

    return order;
  }

  getOrders(): Order[] {
    const orders = localStorage.getItem('orders');
    return orders ? JSON.parse(orders) : [];
  }

  getOrderById(id: string): Order | undefined {
    return this.getOrders().find(o => o.id === id);
  }

  updateOrderStatus(orderId: string, status: Order['status']): void {
    const orders = this.getOrders();
    const order = orders.find(o => o.id === orderId);
    if (order) {
      order.status = status;
      order.updatedAt = new Date();
      localStorage.setItem('orders', JSON.stringify(orders));
    }
  }

  deleteOrder(orderId: string): void {
    const orders = this.getOrders().filter(o => o.id !== orderId);
    localStorage.setItem('orders', JSON.stringify(orders));
  }

  deleteOrders(orderIds: string[]): void {
    let orders = this.getOrders();
    orders = orders.filter(o => !orderIds.includes(o.id));
    localStorage.setItem('orders', JSON.stringify(orders));
  }

  /**
   * Insere pedidos de demonstração (substitui ou adiciona aos existentes dependendo do merge)
   */
  seedDemoOrders(demoOrders: Order[], replaceExisting: boolean = false): void {
    if (replaceExisting) {
      localStorage.setItem('orders', JSON.stringify(demoOrders));
      return;
    }
    const orders = this.getOrders();
    const merged = [...orders, ...demoOrders];
    localStorage.setItem('orders', JSON.stringify(merged));
  }

  private saveCart(cart: CartItem[]): void {
    localStorage.setItem('cart', JSON.stringify(cart));
  }
}

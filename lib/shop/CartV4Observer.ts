// ✅ V4 - OBSERVER PATTERN: Notify observers about cart changes
// Pattern: Observer - decouple notifications, multiple subscribers

export interface Product {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface DiscountStrategy {
  calculateDiscount(subtotal: number): number;
}

// PATTERN: Observer Interface - abstracts notification behavior
export interface CartObserver {
  onCartChanged(cart: CartSnapshot): void;
}

// Data Transfer Object for observers
export interface CartSnapshot {
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
}

// Concrete Observer 1: Console Logger
export class ConsoleNotifier implements CartObserver {
  onCartChanged(snapshot: CartSnapshot): void {
    console.log(
      `[Cart Updated] Items: ${snapshot.items.length}, Total: $${snapshot.total}`,
    );
  }
}

// Concrete Observer 2: Price Drop Alert (NEW)
export class PriceDropNotifier implements CartObserver {
  private previousTotal: number = 0;

  onCartChanged(snapshot: CartSnapshot): void {
    if (this.previousTotal > snapshot.total && this.previousTotal > 0) {
      console.log(
        `🎉 Price dropped! Was $${this.previousTotal}, now $${snapshot.total}`,
      );
    }
    this.previousTotal = snapshot.total;
  }
}

// Concrete Observer 3: Tax Calculator
export class TaxCalculator implements CartObserver {
  constructor(private taxRate: number = 0.08) {}

  onCartChanged(snapshot: CartSnapshot): void {
    const tax = snapshot.total * this.taxRate;
    console.log(
      `📊 Tax (${(this.taxRate * 100).toFixed(0)}%): $${tax.toFixed(2)}`,
    );
  }
}

class NoDiscountStrategy implements DiscountStrategy {
  calculateDiscount(): number {
    return 0;
  }
}

export class ShoppingCart {
  private items: CartItem[] = [];
  private discountStrategy: DiscountStrategy;
  private observers: Set<CartObserver> = new Set();

  constructor(discountStrategy: DiscountStrategy = new NoDiscountStrategy()) {
    this.discountStrategy = discountStrategy;
  }

  // PATTERN: Observer management
  subscribe(observer: CartObserver): void {
    this.observers.add(observer);
  }

  unsubscribe(observer: CartObserver): void {
    this.observers.delete(observer);
  }

  private notifyObservers(): void {
    const snapshot = this.getSnapshot();
    this.observers.forEach((observer) => observer.onCartChanged(snapshot));
  }

  private getSnapshot(): CartSnapshot {
    const subtotal = this.calculateSubtotal();
    const discount = this.discountStrategy.calculateDiscount(subtotal);
    return {
      items: [...this.items],
      subtotal,
      discount,
      total: subtotal - discount,
    };
  }

  setDiscountStrategy(strategy: DiscountStrategy): void {
    this.discountStrategy = strategy;
    this.notifyObservers();
  }

  private findItemIndex(productId: string): number {
    return this.items.findIndex((item) => item.product.id === productId);
  }

  addProduct(product: Product, quantity: number): void {
    const itemIndex = this.findItemIndex(product.id);
    if (itemIndex !== -1) {
      this.items[itemIndex].quantity += quantity;
    } else {
      this.items.push({ product, quantity });
    }
    this.notifyObservers();
  }

  removeProduct(product: Product, quantity: number): void {
    const itemIndex = this.findItemIndex(product.id);
    if (itemIndex !== -1) {
      this.items[itemIndex].quantity -= quantity;
      if (this.items[itemIndex].quantity <= 0) {
        this.items.splice(itemIndex, 1);
      }
      this.notifyObservers();
    }
  }

  private calculateSubtotal(): number {
    return this.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0,
    );
  }

  getTotal(): number {
    const snapshot = this.getSnapshot();
    return snapshot.total;
  }

  getSubtotal(): number {
    return this.calculateSubtotal();
  }

  getDiscount(): number {
    return this.getSnapshot().discount;
  }

  getItems(): CartItem[] {
    return [...this.items];
  }

  private formatItemLine(item: CartItem): string {
    return `${item.product.name}: ${item.quantity} x $${item.product.price}`;
  }

  displayCart(): string {
    return this.items.map((item) => this.formatItemLine(item)).join("\n");
  }

  clearCart(): void {
    this.items = [];
    this.notifyObservers();
  }
}

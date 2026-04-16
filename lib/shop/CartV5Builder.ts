// ✅ V5 - BUILDER PATTERN: Create complex product objects
// Pattern: Builder - flexible object construction, handles optional properties

export interface ProductBase {
  id: string;
  name: string;
  price: number;
}

export interface Product extends ProductBase {
  category?: string;
  tags?: string[];
  weight?: number;
  stock?: number;
  description?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface DiscountStrategy {
  calculateDiscount(subtotal: number): number;
}

export interface CartObserver {
  onCartChanged(cart: CartSnapshot): void;
}

export interface CartSnapshot {
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
}

// PATTERN: Builder for Product construction
export class ProductBuilder {
  private product: Product;

  constructor(id: string, name: string, price: number) {
    this.product = { id, name, price };
  }

  withCategory(category: string): this {
    this.product.category = category;
    return this;
  }

  withTags(tags: string[]): this {
    this.product.tags = tags;
    return this;
  }

  withWeight(weight: number): this {
    this.product.weight = weight;
    return this;
  }

  withStock(stock: number): this {
    this.product.stock = stock;
    return this;
  }

  withDescription(description: string): this {
    this.product.description = description;
    return this;
  }

  build(): Product {
    return { ...this.product };
  }
}

export class ConsoleNotifier implements CartObserver {
  onCartChanged(snapshot: CartSnapshot): void {
    console.log(
      `[Cart Updated] Items: ${snapshot.items.length}, Total: $${snapshot.total}`,
    );
  }
}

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
    return this.getSnapshot().total;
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

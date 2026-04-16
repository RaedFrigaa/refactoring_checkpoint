// ✅ V3 - STRATEGY PATTERN: Flexible discount algorithms
// Pattern: Strategy - decouple discount algorithms, make them interchangeable

export interface Product {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

// PATTERN: Strategy Interface - allows multiple discount implementations
export interface DiscountStrategy {
  calculateDiscount(subtotal: number): number;
}

// Concrete Strategy 1: Volume-based discounts
export class VolumeDiscountStrategy implements DiscountStrategy {
  constructor(
    private threshold: number,
    private rate: number,
  ) {}

  calculateDiscount(subtotal: number): number {
    return subtotal > this.threshold ? subtotal * this.rate : 0;
  }
}

// Concrete Strategy 2: Tiered discounts (NEW)
export class TieredDiscountStrategy implements DiscountStrategy {
  private tiers: Array<{ threshold: number; rate: number }> = [];

  addTier(threshold: number, rate: number): this {
    this.tiers.push({ threshold, rate });
    this.tiers.sort((a, b) => b.threshold - a.threshold);
    return this;
  }

  calculateDiscount(subtotal: number): number {
    for (const tier of this.tiers) {
      if (subtotal > tier.threshold) {
        return subtotal * tier.rate;
      }
    }
    return 0;
  }
}

// Concrete Strategy 3: No discount (NULL OBJECT PATTERN)
export class NoDiscountStrategy implements DiscountStrategy {
  calculateDiscount(): number {
    return 0;
  }
}

export class ShoppingCart {
  private items: CartItem[] = [];
  private discountStrategy: DiscountStrategy;

  constructor(discountStrategy: DiscountStrategy = new NoDiscountStrategy()) {
    this.discountStrategy = discountStrategy;
  }

  // NEW: Ability to change strategy at runtime
  setDiscountStrategy(strategy: DiscountStrategy): void {
    this.discountStrategy = strategy;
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
  }

  removeProduct(product: Product, quantity: number): void {
    const itemIndex = this.findItemIndex(product.id);
    if (itemIndex !== -1) {
      this.items[itemIndex].quantity -= quantity;
      if (this.items[itemIndex].quantity <= 0) {
        this.items.splice(itemIndex, 1);
      }
    }
  }

  private calculateSubtotal(): number {
    return this.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0,
    );
  }

  getTotal(): number {
    const subtotal = this.calculateSubtotal();
    const discount = this.discountStrategy.calculateDiscount(subtotal);
    return subtotal - discount;
  }

  getSubtotal(): number {
    return this.calculateSubtotal();
  }

  getDiscount(): number {
    return this.discountStrategy.calculateDiscount(this.calculateSubtotal());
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
  }
}

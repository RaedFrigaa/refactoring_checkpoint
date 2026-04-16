// ✅ V2 - FIRST REFACTOR: Extract Methods & Clean Code
// Improvements: Rename variables, Extract methods, Remove duplication, Add interfaces

export interface Product {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

// FIRST PRINCIPLE: Single Responsibility
export interface DiscountCalculator {
  calculateDiscount(subtotal: number): number;
}

// REFACTOR: Extract discount logic
class SimpleDiscountCalculator implements DiscountCalculator {
  private readonly PREMIUM_THRESHOLD = 100;
  private readonly PREMIUM_RATE = 0.1;
  private readonly STANDARD_THRESHOLD = 50;
  private readonly STANDARD_RATE = 0.05;

  calculateDiscount(subtotal: number): number {
    if (subtotal > this.PREMIUM_THRESHOLD) {
      return subtotal * this.PREMIUM_RATE;
    }
    if (subtotal > this.STANDARD_THRESHOLD) {
      return subtotal * this.STANDARD_RATE;
    }
    return 0;
  }
}

export class ShoppingCart {
  private items: CartItem[] = [];
  private discountCalculator: DiscountCalculator;

  constructor(
    discountCalculator: DiscountCalculator = new SimpleDiscountCalculator(),
  ) {
    this.discountCalculator = discountCalculator;
  }

  // REFACTOR: Extracted helper to find item by product id
  private findItemIndex(productId: string): number {
    return this.items.findIndex((item) => item.product.id === productId);
  }

  // REFACTOR: Clear naming, explicit parameter names
  addProduct(product: Product, quantity: number): void {
    const itemIndex = this.findItemIndex(product.id);
    if (itemIndex !== -1) {
      this.items[itemIndex].quantity += quantity;
    } else {
      this.items.push({ product, quantity });
    }
  }

  // REFACTOR: Removed duplication, reused findItem
  removeProduct(product: Product, quantity: number): void {
    const itemIndex = this.findItemIndex(product.id);
    if (itemIndex !== -1) {
      this.items[itemIndex].quantity -= quantity;
      if (this.items[itemIndex].quantity <= 0) {
        this.items.splice(itemIndex, 1);
      }
    }
  }

  // REFACTOR: Extracted calculation methods
  private calculateSubtotal(): number {
    return this.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0,
    );
  }

  // REFACTOR: Separated concerns
  getTotal(): number {
    const subtotal = this.calculateSubtotal();
    const discount = this.discountCalculator.calculateDiscount(subtotal);
    return subtotal - discount;
  }

  getDiscount(): number {
    return this.discountCalculator.calculateDiscount(this.calculateSubtotal());
  }

  // REFACTOR: Better formatting, single concern
  getItems(): CartItem[] {
    return [...this.items];
  }

  // REFACTOR: Extracted formatting logic
  private formatItemLine(item: CartItem): string {
    return `${item.product.name}: ${item.quantity} x $${item.product.price}`;
  }

  // REFACTOR: Focused responsibility
  displayCart(): string {
    return this.items.map((item) => this.formatItemLine(item)).join("\n");
  }

  clearCart(): void {
    this.items = [];
  }
}

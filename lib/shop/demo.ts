// Demo showing all refactoring patterns in action
import {
  ShoppingCart,
  ProductBuilder,
  ConsoleNotifier,
  PriceDropNotifier,
} from "./CartV5Builder";
import {
  VolumeDiscountStrategy,
  TieredDiscountStrategy,
} from "./CartV3Strategy";
import { TaxCalculator } from "./CartV4Observer";

export function runShoppingCartDemo() {
  console.log("🛒 SHOPPING CART REFACTORING DEMO\n");

  // ===== BUILDER PATTERN DEMO =====
  console.log("📦 Creating products with Builder Pattern:");
  const laptop = new ProductBuilder("p1", "Laptop", 999)
    .withCategory("Electronics")
    .withTags(["computer", "portable"])
    .withWeight(2.5)
    .withStock(5)
    .withDescription("High-performance laptop")
    .build();

  const mouse = new ProductBuilder("p2", "Mouse", 29)
    .withCategory("Accessories")
    .withTags(["input-device"])
    .withWeight(0.1)
    .build();

  console.log(`✓ Created: ${laptop.name} (${laptop.category})`);
  console.log(`✓ Created: ${mouse.name} (${mouse.category})\n`);

  // ===== OBSERVER PATTERN DEMO =====
  console.log("👁️  Subscribing to cart changes:");
  const cart = new ShoppingCart();

  const consoleNotifier = new ConsoleNotifier();
  const priceDropNotifier = new PriceDropNotifier();
  const taxCalculator = new TaxCalculator(0.08);

  cart.subscribe(consoleNotifier);
  cart.subscribe(priceDropNotifier);
  cart.subscribe(taxCalculator);
  console.log(
    "✓ Subscribed: ConsoleNotifier, PriceDropNotifier, TaxCalculator\n",
  );

  // ===== BASIC CART OPERATIONS =====
  console.log("🛍️  Adding products to cart:");
  cart.addProduct(laptop, 1);
  cart.addProduct(mouse, 2);
  console.log("");

  console.log("📋 Cart contents:");
  console.log(cart.displayCart());
  console.log(`Subtotal: $${cart.getSubtotal()}`);
  console.log(`Total (no discount): $${cart.getTotal()}\n`);

  // ===== STRATEGY PATTERN DEMO =====
  console.log("💰 Applying Strategy Pattern - Volume Discount:");
  const volumeDiscount = new VolumeDiscountStrategy(100, 0.1);
  cart.setDiscountStrategy(volumeDiscount);
  console.log(`Discount: $${cart.getDiscount().toFixed(2)}`);
  console.log(`Total: $${cart.getTotal().toFixed(2)}\n`);

  console.log("💰 Switching to Tiered Discount Strategy:");
  const tieredDiscount = new TieredDiscountStrategy()
    .addTier(100, 0.1)
    .addTier(50, 0.05)
    .addTier(1000, 0.15);

  cart.setDiscountStrategy(tieredDiscount);
  console.log(`Discount: $${cart.getDiscount().toFixed(2)}`);
  console.log(`Total: $${cart.getTotal().toFixed(2)}\n`);

  console.log("🗑️  Removing products:");
  cart.removeProduct(mouse, 1);
  console.log("");

  console.log("🧹 Clearing cart:");
  cart.clearCart();
  console.log("✓ Cart cleared\n");

  return cart;
}

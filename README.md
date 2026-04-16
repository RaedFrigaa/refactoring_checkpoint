# 🛒 Shopping Cart - Design Patterns Refactoring

A progressive refactoring exercise demonstrating clean code principles and design patterns (Strategy, Observer, Builder) through 5 iterations of a shopping cart system.

## 📚 What's Inside

### **5 Iterations of Refactoring**

1. **V1**: Messy code with code smells
2. **V2**: Clean code - extract methods, remove duplication
3. **V3**: Strategy pattern - flexible discount algorithms
4. **V4**: Observer pattern - decoupled notifications
5. **V5**: Builder pattern - complex object construction

### **Files Structure**

```
lib/shop/
├── CartV1Messy.ts          # ❌ Original messy code
├── CartV2Refactored.ts     # ✅ Clean code refactoring
├── CartV3Strategy.ts       # ✅ Strategy pattern for discounts
├── CartV4Observer.ts       # ✅ Observer pattern for notifications
├── CartV5Builder.ts        # ✅ Builder pattern (production)
├── demo.ts                 # Demo script
└── index.ts                # Production exports
```

### **Interactive UI**

- `app/components/ShoppingCartUI.tsx` - React component demonstrating all patterns
- Try different discount strategies
- Add/remove products
- See real-time calculations

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## 🎯 Patterns Demonstrated

### **Strategy Pattern** (V3)

Pluggable discount algorithms:

```typescript
const volume = new VolumeDiscountStrategy(100, 0.1);
const tiered = new TieredDiscountStrategy().addTier(100, 0.1);
cart.setDiscountStrategy(volume); // Switch at runtime
```

### **Observer Pattern** (V4)

Decouple notifications:

```typescript
cart.subscribe(new ConsoleNotifier());
cart.subscribe(new PriceDropNotifier());
cart.addProduct(product, 1); // All observers notified automatically
```

### **Builder Pattern** (V5)

Fluent, flexible object creation:

```typescript
const laptop = new ProductBuilder("id", "Laptop", 999)
  .withCategory("Electronics")
  .withTags(["computer"])
  .withWeight(2.5)
  .build();
```

## 📖 Read the Full Report

See [REFACTORING_REPORT.md](./REFACTORING_REPORT.md) for:

- Detailed analysis of each iteration
- Code smells identified and fixed
- SOLID principles explained
- Metrics and improvements
- Before/after comparisons

## ✨ Key Principles Applied

- ✅ Single Responsibility
- ✅ Open/Closed Principle
- ✅ DRY (Don't Repeat Yourself)
- ✅ Proper Naming
- ✅ Extracting Methods
- ✅ Remove Magic Numbers
- ✅ Dependency Injection
- ✅ Interface Segregation

## 🧪 Test It Out

1. Add products to cart
2. Try different discount strategies
3. Watch console logs for observer notifications
4. Remove items and see price updates
5. Use the Builder API for flexible product creation

## 📊 Metrics

| Metric        | V1      | V5      |
| ------------- | ------- | ------- |
| Methods       | 5       | 10+     |
| Duplication   | 40%     | 5%      |
| Extensibility | ❌ Hard | ✅ Easy |
| Testability   | ❌ Low  | ✅ High |

## 🎓 Learning Outcomes

This exercise teaches:

- How to identify code smells
- Refactoring techniques and best practices
- Design pattern implementation
- SOLID principles in practice
- Progressive improvement without breaking changes

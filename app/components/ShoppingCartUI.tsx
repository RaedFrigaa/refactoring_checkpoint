"use client";

import { useState } from "react";
import {
  ShoppingCart as Cart,
  ProductBuilder,
  CartSnapshot,
} from "@/lib/shop/CartV5Builder";
import {
  VolumeDiscountStrategy,
  TieredDiscountStrategy,
} from "@/lib/shop/CartV3Strategy";
import { ConsoleNotifier, PriceDropNotifier } from "@/lib/shop/CartV4Observer";

interface UICartState {
  items: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
  }>;
  subtotal: number;
  discount: number;
  total: number;
}

export function ShoppingCartUI() {
  const [cart] = useState(() => new Cart());
  const [cartState, setCartState] = useState<UICartState>({
    items: [],
    subtotal: 0,
    discount: 0,
    total: 0,
  });
  const [discountType, setDiscountType] = useState("none");

  // Setup observer to update UI
  cart.subscribe({
    onCartChanged: (snapshot: CartSnapshot) => {
      setCartState({
        items: snapshot.items.map((item) => ({
          id: item.product.id,
          name: item.product.name,
          price: item.product.price,
          quantity: item.quantity,
        })),
        subtotal: snapshot.subtotal,
        discount: snapshot.discount,
        total: snapshot.total,
      });
    },
  });

  // Setup demo products
  const products = [
    new ProductBuilder("p1", "Laptop", 999)
      .withCategory("Electronics")
      .withTags(["computer"])
      .build(),
    new ProductBuilder("p2", "Mouse", 29)
      .withCategory("Accessories")
      .withTags(["input"])
      .build(),
    new ProductBuilder("p3", "Keyboard", 79)
      .withCategory("Accessories")
      .withTags(["input"])
      .build(),
  ];

  const handleAddProduct = (product: any) => {
    cart.addProduct(product, 1);
  };

  const handleRemoveProduct = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    if (product) {
      cart.removeProduct(product, 1);
    }
  };

  const handleDiscountChange = (type: string) => {
    setDiscountType(type);
    if (type === "volume") {
      cart.setDiscountStrategy(new VolumeDiscountStrategy(100, 0.1));
    } else if (type === "tiered") {
      const tiered = new TieredDiscountStrategy()
        .addTier(500, 0.15)
        .addTier(100, 0.1)
        .addTier(50, 0.05);
      cart.setDiscountStrategy(tiered);
    } else {
      // Reset to no discount
      cart.setDiscountStrategy({
        calculateDiscount: () => 0,
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          🛒 Shopping Cart
        </h1>
        <p className="text-gray-600 mb-8">
          Demonstrating design patterns: Builder, Observer, Strategy
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Products */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Available Products
              </h2>
              <div className="space-y-3">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {product.name}
                      </h3>
                      <p className="text-sm text-gray-600">${product.price}</p>
                    </div>
                    <button
                      onClick={() => handleAddProduct(product)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition">
                      Add
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Discount Options */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                💰 Discount Strategy
              </h2>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="discount"
                    value="none"
                    checked={discountType === "none"}
                    onChange={(e) => handleDiscountChange(e.target.value)}
                    className="mr-2"
                  />
                  No Discount
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="discount"
                    value="volume"
                    checked={discountType === "volume"}
                    onChange={(e) => handleDiscountChange(e.target.value)}
                    className="mr-2"
                  />
                  Volume Discount (10% over $100)
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="discount"
                    value="tiered"
                    checked={discountType === "tiered"}
                    onChange={(e) => handleDiscountChange(e.target.value)}
                    className="mr-2"
                  />
                  Tiered Discount
                </label>
              </div>
            </div>
          </div>

          {/* Cart Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Cart Summary
              </h2>

              {cartState.items.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Cart is empty</p>
              ) : (
                <>
                  <div className="space-y-3 mb-6 border-b pb-4">
                    {cartState.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="font-semibold text-gray-800">
                            {item.name}
                          </p>
                          <p className="text-sm text-gray-600">
                            {item.quantity} x ${item.price}
                          </p>
                        </div>
                        <button
                          onClick={() => handleRemoveProduct(item.id)}
                          className="text-red-500 hover:text-red-700 ml-2">
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-gray-700">
                      <span>Subtotal:</span>
                      <span>${cartState.subtotal.toFixed(2)}</span>
                    </div>
                    {cartState.discount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Discount:</span>
                        <span>-${cartState.discount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-xl font-bold text-gray-900 border-t pt-2">
                      <span>Total:</span>
                      <span>${cartState.total.toFixed(2)}</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

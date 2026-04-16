// ❌ V1 - MESSY CODE WITH SMELLS
// Code Smells: Duplication, Long methods, Magic numbers, No separation of concerns

export interface Product {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export class ShoppingCart {
  private items: CartItem[] = [];
  private disc: number = 0; // Magic number, poor naming

  addProduct(p: Product, q: number) {
    // Poor parameter names
    let found = false;
    for (let i = 0; i < this.items.length; i++) {
      if (this.items[i].product.id === p.id) {
        this.items[i].quantity += q;
        found = true;
        break;
      }
    }
    if (!found) {
      this.items.push({ product: p, quantity: q });
    }
  }

  // DUPLICATION: Same logic repeated with different names
  removeProduct(p: Product, q: number) {
    let found = false;
    for (let i = 0; i < this.items.length; i++) {
      if (this.items[i].product.id === p.id) {
        this.items[i].quantity -= q;
        if (this.items[i].quantity <= 0) {
          this.items.splice(i, 1);
        }
        found = true;
        break;
      }
    }
  }

  // LONG METHOD: Does too much
  getTotal() {
    let t = 0;
    for (let i = 0; i < this.items.length; i++) {
      t += this.items[i].product.price * this.items[i].quantity;
    }
    // Magic numbers and unclear logic
    if (t > 100) {
      this.disc = t * 0.1;
    } else if (t > 50) {
      this.disc = t * 0.05;
    } else {
      this.disc = 0;
    }
    return t - this.disc;
  }

  // DUPLICATION: Same loop pattern repeated
  printCart() {
    let s = "";
    for (let i = 0; i < this.items.length; i++) {
      s +=
        this.items[i].product.name +
        ": " +
        this.items[i].quantity +
        " x $" +
        this.items[i].product.price +
        "\n";
    }
    console.log(s);
  }

  // NO SINGLE RESPONSIBILITY: Export, Format, Calculate all mixed
  exportCart() {
    let s = "CART_EXPORT\n";
    for (let i = 0; i < this.items.length; i++) {
      s +=
        this.items[i].product.id +
        "," +
        this.items[i].product.name +
        "," +
        this.items[i].product.price +
        "," +
        this.items[i].quantity +
        "\n";
    }
    s += "TOTAL: " + this.getTotal() + "\n";
    return s;
  }

  clearCart() {
    this.items = [];
    this.disc = 0;
  }
}

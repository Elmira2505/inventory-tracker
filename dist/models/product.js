"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Product {
    static taxRate = 0.05;
    sku;
    name;
    price;
    constructor(sku, name, price) {
        this.sku = sku;
        this.name = name;
        this.price = price;
    }
    displayDetails() {
        return `SKU: ${this.sku.padEnd(4)} |  name: ${this.name.padEnd(10)} = ${String(this.price).padStart(5)} $`;
    }
    getPriceWithTax() {
        return this.price * (Product.taxRate + 1);
    }
}
exports.default = Product;
const product1 = new Product("sku1", "Laptop", 1200);
console.log(product1.displayDetails());
console.log("price with tax", product1.getPriceWithTax());
//# sourceMappingURL=product.js.map
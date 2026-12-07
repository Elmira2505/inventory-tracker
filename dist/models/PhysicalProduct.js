"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const product_1 = __importDefault(require("./product"));
class PhysicalProduct extends product_1.default {
    static taxRate = 0.1;
    weight;
    constructor(sku, name, price, weight) {
        super(sku, name, price);
        this.weight = weight;
    }
    getPriceWithTax() {
        return this.price * (product_1.default.taxRate + 1);
    }
    get formattedFileSize() {
        return `a weigth is  ${this.weight}kg`;
    }
}
exports.default = PhysicalProduct;
const product1D = new PhysicalProduct("sku1", "Laptop", 1200, 3);
console.log(product1D.displayDetails());
console.log("price no  tax", product1D.getPriceWithTax());
console.log(product1D.formattedFileSize);
//# sourceMappingURL=PhysicalProduct.js.map
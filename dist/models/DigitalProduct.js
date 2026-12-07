"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const product_1 = __importDefault(require("./product"));
class DigitalProduct extends product_1.default {
    fileSize;
    constructor(sku, name, price, fileSize) {
        super(sku, name, price);
        this.fileSize = fileSize;
    }
    getPriceWithTax() {
        return this.price;
    }
    get formattedFileSize() {
        return `a digital download of ${this.fileSize}MB`;
    }
}
exports.default = DigitalProduct;
const product1D = new DigitalProduct("sku1", "Laptop", 1200, 3);
console.log(product1D.displayDetails());
console.log("price no  tax", product1D.getPriceWithTax());
console.log(product1D.formattedFileSize);
//# sourceMappingURL=DigitalProduct.js.map
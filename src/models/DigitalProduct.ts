import Product from "./product";

export default class DigitalProduct extends Product {
  fileSize: number;

  constructor(sku: string, name: string, price: number, fileSize: number) {
    super(sku, name, price);
    this.fileSize = fileSize;
  }
  override getPriceWithTax(): number {
    return this.price;
  }
  get formattedFileSize(): string {
    return `a digital download of ${this.fileSize}MB`;
  }
}
const product1D = new DigitalProduct("sku1", "Laptop", 1200, 3);
console.log(product1D.displayDetails());
console.log("price no  tax", product1D.getPriceWithTax());
console.log(product1D.formattedFileSize);

import Product from "./product";

export default class PhysicalProduct extends Product {
  public static taxRate = 0.1;
  weight: number;

  constructor(sku: string, name: string, price: number, weight: number) {
    super(sku, name, price);
    this.weight = weight;
  }
  override getPriceWithTax(): number {
    return this.price * (Product.taxRate + 1);
  }
  get formattedFileSize(): string {
    return `a weigth is  ${this.weight}kg`;
  }
}
const product1D = new PhysicalProduct("sku1", "Laptop", 1200, 3);
console.log(product1D.displayDetails());
console.log("price no  tax", product1D.getPriceWithTax());
console.log(product1D.formattedFileSize);
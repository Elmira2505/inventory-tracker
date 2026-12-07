export default class Product {
  public static taxRate = 0.05;

  private sku: string;
  public name: string;
  protected price: number;

  constructor(sku: string, name: string, price: number) {
    this.sku = sku;
    this.name = name;
    this.price = price;
  }
  displayDetails(): string {
    return `SKU: ${this.sku.padEnd(4)} |  name: ${this.name.padEnd(10)} = ${String(this.price).padStart(5)} $`;
  }
  getPriceWithTax(): number {
    return this.price * (Product.taxRate + 1);
  }
}

const product1 = new Product("sku1", "Laptop", 1200);
console.log(product1.displayDetails());
console.log("price with tax", product1.getPriceWithTax());

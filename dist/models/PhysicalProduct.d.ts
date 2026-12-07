import Product from "./product";
export default class PhysicalProduct extends Product {
    static taxRate: number;
    weight: number;
    constructor(sku: string, name: string, price: number, weight: number);
    getPriceWithTax(): number;
    get formattedFileSize(): string;
}
//# sourceMappingURL=PhysicalProduct.d.ts.map
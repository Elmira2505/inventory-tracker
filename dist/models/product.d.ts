export default class Product {
    static taxRate: number;
    private sku;
    name: string;
    protected price: number;
    constructor(sku: string, name: string, price: number);
    displayDetails(): string;
    getPriceWithTax(): number;
}
//# sourceMappingURL=product.d.ts.map
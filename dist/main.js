"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const PhysicalProduct_1 = __importDefault(require("./models/PhysicalProduct"));
const DigitalProduct_1 = __importDefault(require("./models/DigitalProduct"));
const catalogProduct = [
    new PhysicalProduct_1.default("PH1", "Table", 1000, 12),
    new PhysicalProduct_1.default("PH2", "Head Phone", 120, 0.4),
    new PhysicalProduct_1.default("PH3", "Laptop", 3000, 4),
    new PhysicalProduct_1.default("PH4", "Monitor", 230, 2),
    new PhysicalProduct_1.default("PH5", "Printer", 1450, 2.5),
    new DigitalProduct_1.default("D1", "Table", 1000, 12),
    new DigitalProduct_1.default("D2", "Head Phone", 1000, 12),
    new DigitalProduct_1.default("D3", "Laptop", 1000, 12),
    new DigitalProduct_1.default("D4", "Monitor", 1000, 12),
    new DigitalProduct_1.default("D5", "Printer", 1000, 12),
    new DigitalProduct_1.default("D6", "Mouse", 1000, 12),
    new DigitalProduct_1.default("D1", "JS", 300, 12),
    new DigitalProduct_1.default("D2", "React", 230, 6),
    new DigitalProduct_1.default("D3", "HTML", 150, 3),
    new DigitalProduct_1.default("D4", "CSS", 230, 4),
    new DigitalProduct_1.default("D5", "GIT HUB", 100, 7),
];
for (const product of catalogProduct) {
    console.log(`${product.displayDetails()}  |  with tax ${String(product.getPriceWithTax()).padStart(7)} $`);
}
//# sourceMappingURL=main.js.map
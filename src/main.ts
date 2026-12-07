import PhysicalProduct from "./models/PhysicalProduct";
import DigitalProduct from "./models/DigitalProduct";
const catalogProduct = [
  new PhysicalProduct("PH1", "Table", 1000, 12),
  new PhysicalProduct("PH2", "Head Phone", 120, 0.4),
  new PhysicalProduct("PH3", "Laptop", 3000, 4),
  new PhysicalProduct("PH4", "Monitor", 230, 2),
  new PhysicalProduct("PH5", "Printer", 1450, 2.5),
  new DigitalProduct("D1", "Table", 1000, 12),
  new DigitalProduct("D2", "Head Phone", 1000, 12),
  new DigitalProduct("D3", "Laptop", 1000, 12),
  new DigitalProduct("D4", "Monitor", 1000, 12),
  new DigitalProduct("D5", "Printer", 1000, 12),
  new DigitalProduct("D6", "Mouse", 1000, 12),
  new DigitalProduct("D1", "JS", 300, 12),
  new DigitalProduct("D2", "React", 230, 6),
  new DigitalProduct("D3", "HTML", 150, 3),
  new DigitalProduct("D4", "CSS", 230, 4),
  new DigitalProduct("D5", "GIT HUB", 100, 7),
];

for (const product of catalogProduct) {
  console.log(
    `${product.displayDetails()}  |  with tax ${String(product.getPriceWithTax()).padStart(7)} $`,
  );
}

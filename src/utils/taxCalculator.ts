import Product from '../models/product'
export default function calculateTax(product: Product){
    return product.getPriceWithTax();
}
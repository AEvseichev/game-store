import ProductModel from "../models/ProductModel.js"
import productsMockData from "../data/productMockData.js"

class ProductService {
    #products = []

    async load() {
        const products = []
        const usedIds = new Set()

        for (const data of productsMockData) {
            try {
                const product = new ProductModel(
                    data.id,
                    data.name,
                    data.price,
                    data.image,
                    data.description
                )
                if (usedIds.has(product.id)) {
                    throw new Error(`Duplicate product ID: ${product.id}`)
                }

                products.push(product)
                usedIds.add(product.id)
            } catch (error) {
                console.error(`Error creating product for data:`, data, error)
            }
        }
        
        if (productsMockData.length > 0 && products.length === 0) {
            throw new Error("All product data is invalid. No products were loaded.")
        }

        this.#products = products
    }

    getAll() {
        return [...this.#products]
    }

    getById(id) {
        return this.#products.find(product => product.id === id)
    }
}

export default ProductService 

import ProductService from "./services/ProductService.js"
import createProductCard from "./views/createProductCard.js"

const productService = new ProductService()

async function main() {
    await productService.load()

    const catalog = document.querySelector("#catalog")
    const product = productService.getById("game-001")

    if (!catalog) {
        throw new Error('Catalog container "#catalog" was not found.')
    }

    if (product) {
        catalog.appendChild(createProductCard(product))
    }
}

main().catch(error => {
    console.error("Application startup failed:", error)
})
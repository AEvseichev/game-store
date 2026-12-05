import ProductService from "./services/ProductService.js"

const productService = new ProductService()

async function main() {
    await productService.load()

    console.log("All products:", productService.getAll())
    console.log("First product:", productService.getById("game-001"))
}

main().catch(error => {
    console.error("Application startup failed:", error)
})
import ProductService from "./services/ProductService.js"
import CatalogView from "./views/CatalogView.js"
import ShopPresenter from "./presenters/ShopPresenter.js"

const productService = new ProductService()

const catalogView = new CatalogView({
    container: document.querySelector("#catalog"),
    searchInput: document.querySelector("#search")
})

const shopPresenter = new ShopPresenter({
    productService,
    catalogView
})

shopPresenter.init().catch(error => {
    console.error("Application startup failed:", error)
})
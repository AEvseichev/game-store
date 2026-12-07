import ProductService from "./services/ProductService.js"
import StorageService from "./services/StorageService.js"
import Cart from "./models/Cart.js"
import CatalogView from "./views/CatalogView.js"
import CartView from "./views/CartView.js"
import ShopPresenter from "./presenters/ShopPresenter.js"

const productService = new ProductService()
const storageService = new StorageService()
const cart = new Cart()

const catalogView = new CatalogView({
    container: document.querySelector("#catalog"),
    searchInput: document.querySelector("#search")
})

const cartView = new CartView({
    counter: document.querySelector("#cart-count"),
    openButton: document.querySelector("#cart-button"),
    dialog: document.querySelector("#cart-dialog")
})

const shopPresenter = new ShopPresenter({
    productService,
    storageService,
    catalogView,
    cart,
    cartView
})

shopPresenter.init().catch((error) => {
    console.error("Application startup failed:", error)
})

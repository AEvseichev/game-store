import formatPrice from "../utility/formatterPrice.js"
import getProductImageUrl from "../utility/getProductImageUrl.js"

const createProductCard = (product) => {
    const card = document.createElement("article")
    card.classList.add("product-card")

    const image = document.createElement("img")
    image.classList.add("product-card__image")
    image.src = getProductImageUrl(product.image)
    image.alt = product.name
    image.width = 300
    image.height = 300
    image.loading = "lazy"

    const title = document.createElement("h2")
    title.classList.add("product-card__title")
    title.textContent = product.name

    const description = document.createElement("p")
    description.classList.add("product-card__description")
    description.textContent = product.description

    const price = document.createElement("p")
    price.classList.add("product-card__price")
    price.textContent = formatPrice(product.price)

    const button = document.createElement("button")
    button.classList.add("product-card__button")
    button.type = "button"
    button.textContent = "В корзину"
    button.dataset.action = "add-to-cart"
    button.dataset.productId = product.id

    card.append(image, title, description, price, button)

    return card
}

export default createProductCard

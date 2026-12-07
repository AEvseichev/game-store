const priceFormatter = new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0
})

const formatPrice = (price) => {
    return priceFormatter.format(price / 100)
}

export default formatPrice

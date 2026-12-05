const imageDirectory = new URL(
    "../../assets/images/products/",
    import.meta.url
)

const getProductImageUrl = (imageName) => {
    return new URL(imageName, imageDirectory).href
}

export default getProductImageUrl
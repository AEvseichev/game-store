
const validateRequiredFields = (value, fieldName) => {
    if (typeof value !== "string" || value.trim() === "") {
        throw new Error(`The field "${fieldName}" is required and must be a non-empty string.`)
    }
}

class ProductModel {
    constructor(
        id,
        name,
        price,
        image,
        description
    ) {
        validateRequiredFields(id, "ID")
        validateRequiredFields(name, "Name")
        validateRequiredFields(image, "Image")
        validateRequiredFields(description, "Description")

        if (!Number.isSafeInteger(price) || price < 0) {
            throw new Error("The field 'Price' must be a non-negative integer.")
        }

        this.id = id.trim()
        this.name = name.trim()
        this.price = price
        this.image = image.trim()
        this.description = description.trim()
    }
}

export default ProductModel
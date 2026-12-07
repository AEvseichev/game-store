const CART_STORAGE_KEY = "game-store:cart:v1"

class StorageService {
    loadCart() {
        try {
            const savedCart = localStorage.getItem(CART_STORAGE_KEY)

            if (savedCart === null) {
                return null
            }

            return JSON.parse(savedCart)
        } catch (error) {
            console.warn("Failed to load cart:", error)
            return null
        }
    }

    saveCart(items) {
        try {
            const savedCart = JSON.stringify(items)

            localStorage.setItem(CART_STORAGE_KEY, savedCart)
        } catch (error) {
            console.warn("Failed to save cart:", error)
        }
    }
}

export default StorageService

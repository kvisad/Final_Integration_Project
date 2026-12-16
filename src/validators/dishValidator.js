export function validateDishTitle(dishTitle) {
    if (typeof dishTitle !== "string") {
        throw new Error("Название блюда должно быть строкой");
    }

    if (dishTitle.trim() === "") {
        throw new Error("Название блюда не может быть пустым");
    }
}

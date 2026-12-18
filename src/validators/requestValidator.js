import { validateDishTitle } from "./dishValidator.js";

export function validateUserRequest(userRequest) {
    if (!userRequest || typeof userRequest !== "object" || Array.isArray(userRequest)) {
        throw new Error("Запрос должен быть объектом");
    }

    if (!Number.isInteger(userRequest.userId) || userRequest.userId <= 0) {
        throw new Error("Некорректный ID пользователя");
    }

    validateDishTitle(userRequest.dish);
}
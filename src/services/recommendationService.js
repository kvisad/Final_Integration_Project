import {validateUserRequest} from "../validators/requestValidator.js"
import {getBasePromptByRole} from "../prompts/rolePrompts.js"
import {createPrompt} from "../prompts/promptBuilder.js";
import {getProducts} from "./productService.js";
import {getIngredients} from "../repositories/recipeRepository";
import {getUserById} from "../repositories/userRepository.js"


// TODO: написать обработку ошибок
export async function processUserRequest(userRequest) {
    try {
        validateUserRequest(userRequest);
    } catch (error) {
        throw new AppError(
            error.message || 'Некорректные данные запроса',
            400,
            'VALIDATION_ERROR'
        );
    }
    const user = getUserById(userRequest.userId);
    if (!user) {
        throw new AppError(
            `Пользователь с ID ${userRequest.userId} не найден`,
            404,
            'USER_NOT_FOUND'
        );
    }
    let ingredients, products;
    try {
        [ingredients, products] = await Promise.all([
            getIngredients(userRequest.dish),
            getProducts()
        ]);
    } catch (error) {
        console.error('[DataFetchError]:', error);
        throw new AppError(
            'Не удалось загрузить ингредиенты или список продуктов',
            502,
            'DATA_FETCH_FAILED'
        );
    }

    if (!ingredients || ingredients.length === 0) {
        throw new AppError(
            `Ингредиенты для блюда "${userRequest.dish}" не найдены`,
            404,
            'INGREDIENTS_NOT_FOUND'
        );
    }

    const basePrompt = getBasePromptByRole(user);
    const prompt = createPrompt(basePrompt, userRequest.dish, ingredients, products);

    try {
        const aiResponse = await askAI(prompt);
        
        if (!aiResponse) {
            throw new Error('Пустой ответ от AI');
        }
        
        return aiResponse;
    } catch (error) {
        console.error('[AIServiceError]:', error);
        throw new AppError(
            'Сервис генерации временно недоступен, попробуйте позже',
            503,
            'AI_SERVICE_UNAVAILABLE'
        );
    }
    return await askAI(prompt);
}
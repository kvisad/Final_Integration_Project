import {validateUserRequest} from "../validators/requestValidator.js"
import {getBasePromptByRole} from "../prompts/rolePrompts.js"
import {createPrompt} from "../prompts/promptBuilder.js";
import {getProducts} from "./productService.js";
import {getIngredients} from "../repositories/recipeRepository.js";
import {getUserById} from "../repositories/userRepository.js"
import {askAi} from "./aiService.js"


// TODO: написать обработку ошибок
export async function processUserRequest(userRequest) {
    try {
        validateUserRequest(userRequest);
    } catch (error) {
        throw new Error(
            error.message || 'Некорректные данные запроса',
            400,
            'VALIDATION_ERROR'
        );
    }

    const user = await getUserById(userRequest.userId);

    if (!user) {
        throw new Error(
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
        throw new Error(
            'Не удалось загрузить ингредиенты или список продуктов',
            502,
            'DATA_FETCH_FAILED'
        );
    }

    if (!ingredients || ingredients.length === 0) {
        throw new Error(
            `Ингредиенты для блюда "${userRequest.dish}" не найдены`,
            404,
            'INGREDIENTS_NOT_FOUND'
        );
    }

    const basePrompt = getBasePromptByRole(user);
    const prompt = createPrompt(basePrompt, userRequest.dish, ingredients, products);

    try {
        const aiResponse = await askAi(prompt);

        if (!aiResponse) {
            throw new Error('Пустой ответ от AI');
        }

        return aiResponse;
    } catch (error) {
        console.error('[AIServiceError]:', error);
        throw new Error(
            'Сервис генерации временно недоступен, попробуйте позже',
            503,
            'AI_SERVICE_UNAVAILABLE'
        );
    }
}
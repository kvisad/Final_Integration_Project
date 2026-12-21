import {validateUserRequest} from "../validators/requestValidator.js"
import {getBasePromptByRole} from "../prompts/rolePrompts.js"
import {createPrompt} from "../prompts/promptBuilder.js";
import {getProducts} from "./productService.js";
import {getIngredients} from "../repositories/recipeRepository.js";
import {getUserById} from "../repositories/userRepository.js"
import {askAi} from "./aiService.js"


async function buildRecommendation(userRequest, progress) {
    try {
        validateUserRequest(userRequest);
        progress("Запрос проверен");
    } catch (error) {
        throw new Error(
            error.message || 'Некорректные данные запроса'
        );
    }

    progress("Загрузка пользователя");
    const user = await getUserById(userRequest.userId);

    if (!user) {
        throw new Error(
            `Пользователь с ID ${userRequest.userId} не найден`
        );
    }

    progress("Пользователь загружен", {userId: user.id, role: user.role});

    let ingredients, products;
    progress("Загрузка рецепта и ассортимента");

    try {
        [ingredients, products] = await Promise.all([
            getIngredients(userRequest.dish),
            getProducts()
        ]);
    } catch (error) {
        throw new Error(
            'Не удалось загрузить ингредиенты или список продуктов'
        );
    }

    progress("Рецепт и ассортимент загружены", {
        ingredientsCount: ingredients?.length ?? 0,
        productsCount: products.length
    });

    if (!ingredients || ingredients.length === 0) {
        throw new Error(
            `Ингредиенты для блюда "${userRequest.dish}" не найдены`
        );
    }

    progress("Формирование промпта");
    const basePrompt = getBasePromptByRole(user);
    const prompt = createPrompt(basePrompt, userRequest.dish, ingredients, products);

    progress("Промпт сформирован");

    try {
        progress("Отправка запроса к Gemini");
        const aiResponse = await askAi(prompt);

        if (!aiResponse) {
            throw new Error('Пустой ответ от AI');
        }

        progress("Ответ Gemini получен");
        return aiResponse;
    } catch (error) {
        throw new Error(
            'Сервис генерации временно недоступен, попробуйте позже',
            { cause: error }
        );
    }
}

export async function processUserRequest(userRequest) {
    const startedAt = Date.now();
    let stage = "Получен запрос";
    const progress = (message, details = {}) => {
        stage = message;
        console.info(`[Recommendation] ${message}`, details);
    };

    progress(stage);
    try {
        const recommendation = await buildRecommendation(userRequest, progress);
        progress("Обработка завершена", {durationMs: Date.now() - startedAt});
        return recommendation;
    } catch (error) {
        console.error("[Recommendation] Ошибка обработки", {
            stage,
            message: error.message,
            durationMs: Date.now() - startedAt
        });
        throw error;
    }
}

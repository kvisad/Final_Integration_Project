import { validateUserRequest } from "../validators/requestValidator.js"
import { getBasePromptByRole } from "../prompts/rolePrompts.js"
import { createPrompt } from "../prompts/promptBuilder.js";
import { getProducts } from "./productService.js";
import { getIngredients } from "../repositories/recipeRepository";


// TODO: написать обработку ошибок
export async function processUserRequest(userRequest) {
    validateUserRequest(userRequest);

    const user = getUserById(userRequest.userId);

    const basePrompt = getBasePromptByRole(user);
    const ingredients = await getIngredients(userRequest.dish);
    const products = await getProducts();
    const prompt = createPrompt(basePrompt, userRequest.dish, ingredients, products);

    const aiResponse = await askAI(prompt);
    return aiResponse;
}
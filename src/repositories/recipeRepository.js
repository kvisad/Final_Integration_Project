import { readFile } from "fs/promises";
import { validateDishTitle } from "../validators/dishValidator.js"

export async function getIngredients(dishTitle) {
    validateDishTitle(dishTitle);

    // Возвращает текст файла как string
    const content = await readFile("../../database/recipes.json", "utf-8");

    // TODO: Преобразовать текст в объект и найти список ингредиентов для
    // заданного блюда. Есть ли такого блюда нет, то вывести пустой список ингредиентов
}
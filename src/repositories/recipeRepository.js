import {readFile} from "fs/promises";
import {validateDishTitle} from "../validators/dishValidator.js"

export async function getIngredients(dishTitle) {
    validateDishTitle(dishTitle);

    const content = await readFile(new URL("../../database/recipes.json", import.meta.url),
        "utf-8");

    const { recipes } = JSON.parse(content)
    const foundRecipe = recipes.find(item => item['title'] === dishTitle);

    return foundRecipe ? foundRecipe?.products : [];
}

if (import.meta.main) {
    getIngredients("борщ")
        .then(console.log)
        .catch(console.error);
}
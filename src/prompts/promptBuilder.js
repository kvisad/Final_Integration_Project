export function createPrompt(basePrompt, dishTitle, mandatoryIngredients, products) {
    return `${basePrompt}
    Название блюда: ${dishTitle}
    Обязательные ингредиенты: ${mandatoryIngredients.join(", ")}
    Продукты в магазине: ${products.map(product => product.title).join(", ")}
    `;
}
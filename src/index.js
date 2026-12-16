import { processUserRequest } from "./services/recommendationService.js";

async function main() {
    const authenticatedUserId = 1;
    const dishTitle = "борщ";

    const userRequest = {
        userId: authenticatedUserId,
        dish: dishTitle
    }

    // TODO: добавить обработку ошибок
    console.log(await processUserRequest(userRequest));
}

main();
import { processUserRequest } from "./services/recommendationService.js";

async function main() {
    const authenticatedUserId = 1;
    const dishTitle = "борщ";

    const userRequest = {
        userId: authenticatedUserId,
        dish: dishTitle
    }

    console.log(await processUserRequest(userRequest));
}

main().catch(() => {
    // Подробности ошибки уже записаны сервисом рекомендаций.
    process.exitCode = 1;
});
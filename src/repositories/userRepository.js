import {readFile} from "fs/promises";

export async function getUserById(userId) {
    const content = await readFile(new URL("../../database/users.json", import.meta.url), "utf-8");
    const { users } = JSON.parse(content);
    const foundUser = users.find(user => user.id === userId);

    if (!foundUser) {
        throw new Error(`Could not find user with id ${userId}`);
    }

    return foundUser;
}

if (import.meta.main) {
    getUserById(1)
        .then(console.log)
        .catch(console.error);
}
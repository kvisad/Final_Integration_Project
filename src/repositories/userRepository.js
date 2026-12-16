import { readFile } from "fs/promises";

export async function getUserById(userId) {
    // Возвращает текст файла как string
    const content = await readFile("../../database/users.json", "utf-8");

    // TODO: Преобразовать текст в объект и вернуть user с заданном id
    // В противном случае выкинуть Error
}
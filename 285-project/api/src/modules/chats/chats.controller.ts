import type { chatsRepository } from "./chats.repository";

export class chatsController {
    constructor(private readonly repository: chatsRepository) {}
}
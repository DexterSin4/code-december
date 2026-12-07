import { isConstructorDeclaration } from "typescript/unstable/ast";
import { chatsController } from "./chats.controller";
import { chatsRepository } from "./chats.repository";
import { Database } from "bun:sqlite";

export class ChatsModeule {
    private readonly repository: chatsRepository;
    private readonly controller: chatsController;


constructor(database: Database) {
    this.repository = new chatsRepository(Database);
    this.controller = new chatsController(this.repository);
     }
}
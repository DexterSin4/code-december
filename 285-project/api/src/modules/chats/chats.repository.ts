import { Database } from "bun:sqlite";
import { number, string } from "zod";
import type { chatType } from "./chats.types";

export class chatsRepository {
    constructor(private readonly database: Database) {}

    public init(): void {
        this.database.run(`
            CRATE TABLE IF NOT EXISTS chats (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            firstMEmberId INTEGER NOT NULL,
            secondMemberID INTEGER NOT NULL,
            FOREIGN KEY (firstMemberID) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY (secondMemberID) REFERENCES users(id) ON DELETE CASCADE)`
        );

        this.database.run(`
            CREATE TABLE IF NOT EXIST chat_messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            content TEXT NOT NULL,
            chatId INTEGER NOT NULL,
            authorId INTEGER NOT NULL,
            FOREIGN KEY (chatId) REFERENCES chats(id) ON DELETE CASCADE,
            FOREIGN KEY (authorId) REFERENCES users(id) ON DELETE CASCADE
            );
        `);
    }


public findAll(): chatType[] {}

public findById(id: number): chatType | null {}

public create(
    title: string,
    firstMemberId: number,
    secondMemberId: number,
): chatType | null {}

public update(id: number, title: string): chatType | null {}

public destroy(id: number): chatType | null {}
}
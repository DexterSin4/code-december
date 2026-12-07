import z from "zod";
import { userSchema } from "../users/users.types";

export const chatSchema = z.object({
    id: z.number(),
    title: z.string().min(2),
    firstMemberId: z.number(),
    secondMemberId: z.number(),
});

export const chatWithMembersSchema = chatSchema.extend({
    firstMember: userSchema.pick({ id: true, title: true }),
    secondMemberTitle: userSchema.shape.title,
})
.transform(({ firstMemberTitle, secondMemberTitle, ... chat }) => ({
    ...chat,
    firstMember: { id: chat.firstMemberId, title: firstMemberTitle },
    secondMember: { id: chat.secondMemberId, title: secondMemberTitle},
}));

export const chatCreateSchema = z.object({
    title: z.string().min(2),
    userId: z.number(),
});

export const chatUpdateSchema = z.object({
    title: z.string().min(2),
});

export type chatType = z.infer<typeof chatSchema>;
export type chatWithMemberstype = z.infer<typeof chatWithMembersSchema>;
export type chatWithMembersRowSchema = z.infer<typeof chatWithMembersRowSchema>;
export type chatCreateType = z.infer<typeof chatCreateSchema>;
export type chatUpdateType = z.infer<typeof chatUpdateSchema>;

export const chatMessageSchema = z.object({
    id: z.number(),
    content: z.string().min(1),
    authorId: z.number(),
});

export const chatCreateMessageSchema = z.object({
    content: z.string().min(1),
});

export type chatMessageType = z.infer<typeof chatMessageSchema>;
export type chatMessageCreateType = z.infer<typeof chatCreateMessageSchema>;
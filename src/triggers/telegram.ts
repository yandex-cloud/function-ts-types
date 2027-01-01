// The trigger sends the `Update` object from the Telegram Bot API:
// https://core.telegram.org/bots/api#update
export namespace Telegram {
    type User = {
        id: number;
        is_bot: boolean;
        first_name: string;
        last_name?: string;
        username?: string;
        language_code?: string;
    };

    type Chat = {
        id: number;
        type: "private" | "group" | "supergroup" | "channel";
        // TODO: describe the rest of the fields
    };

    type Message = {
        message_id: number;
        from?: User;
        chat: Chat;
        date: number;
        text?: string;
        // TODO: describe the rest of the fields
    };

    export type Event = {
        update_id: number;
        message?: Message;
        edited_message?: Message;
        channel_post?: Message;
        edited_channel_post?: Message;
        callback_query?: unknown;
        // TODO: describe the rest of the update types
        [key: string]: unknown;
    };
}

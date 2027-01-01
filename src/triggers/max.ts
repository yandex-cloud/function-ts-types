// The trigger sends the `Update` object from the MAX Bot API:
// https://dev.max.ru/docs-api/objects/Update
export namespace Max {
    type User = {
        user_id: number;
        first_name: string;
        last_name?: string;
        username?: string;
        is_bot: boolean;
        last_activity_time?: number;
        name?: string; // deprecated, will be removed
    };

    type Recipient = {
        chat_id: number;
        chat_type: string; // TODO should be enum, e.g. "dialog"
        user_id?: number;
        post_id?: string;
    };

    type MessageBody = {
        mid: string;
        seq?: number;
        text?: string;
        attachments?: {
            type: string;
            payload: Record<string, any>;
        }[];
        markup?: unknown; // TODO: describe type
    };

    type Message = {
        sender: User;
        recipient: Recipient;
        timestamp: number;
        body: MessageBody;
        link?: {
            type: string; // TODO should be enum, e.g. "forward"
            sender?: User;
            chat_id?: number;
            message?: MessageBody;
        };
        stat?: {
            views: number;
        };
        url?: string;
        scheduled_mid?: string;
    };

    export type Event = {
        update_type: string; // TODO should be enum, e.g. message_created
        timestamp: number;
        message?: Message;
        message_id?: string;
        chat_id?: number;
        user_id?: number;
        user_locale?: string;
        // TODO: describe the rest of the update types
        [key: string]: unknown;
    };
}

// The trigger sends the update object in the Telemost API format:
// https://yandex.ru/dev/messenger/doc/ru/api-requests/update-polling
export namespace YandexMessenger {
    type Chat = {
        type: string; // TODO should be enum, e.g. "private"
        id: string;
    };

    type From = {
        id: string;
        display_name?: string;
        login?: string;
        robot?: boolean;
    };

    export type Event = {
        message_id: number;
        timestamp: number;
        chat: Chat;
        from: From;
        update_id: number;
        text?: string;
        // TODO: describe the rest of the fields
        [key: string]: unknown;
    };
}

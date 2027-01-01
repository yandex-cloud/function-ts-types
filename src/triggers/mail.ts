export namespace Mail {
    type Header = {
        name: string;
        values: string[];
    };

    type Attachments = {
        bucket_id: string;
        keys: string[];
    };

    type Message = {
        received_at: string;
        headers: Header[];
        attachments: Attachments;
        message: string;
    };

    export type Event = {
        messages: Message[];
    };
}

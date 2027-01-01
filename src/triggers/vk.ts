// The trigger sends the Callback API event from VK without the `secret` field:
// https://dev.vk.com/ru/api/callback/getting-started
export namespace Vk {
    export type Event = {
        type: string;
        group_id: number;
        object: Record<string, any>; // TODO depends on the event type
    };
}

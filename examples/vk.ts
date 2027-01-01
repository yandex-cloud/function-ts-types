import { Handler } from "../src";

export const handler: Handler.Vk = (event) => {
    const message = event.object["message"] as { text?: string } | undefined;
    return {
        statusCode: 200,
        body: message?.text ?? "",
    };
};

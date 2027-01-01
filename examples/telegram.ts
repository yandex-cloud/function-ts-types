import { Handler } from "../src";

export const handler: Handler.Telegram = (event) => {
    const text = typeof event.message?.text === "string" ? event.message.text : "";
    return {
        statusCode: 200,
        body: text,
    };
};

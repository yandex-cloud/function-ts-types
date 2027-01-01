import { Handler } from "../src";

export const handler: Handler.YandexMessenger = (event) => {
    return {
        statusCode: 200,
        body: event.text ?? "",
    };
};

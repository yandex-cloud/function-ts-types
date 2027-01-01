import { Handler } from "../src";

export const handler: Handler.Max = (event) => {
    return {
        statusCode: 200,
        body: event.message?.body.text ?? "",
    };
};

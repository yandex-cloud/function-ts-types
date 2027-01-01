import { Handler } from "../src";

export const handler: Handler.YandexForms = (event) => {
    const answers = Object.keys(event.data)
        .map((key) => String(event.data[key]?.value ?? ""));
    return {
        statusCode: 200,
        body: answers.join("\n"),
    };
};

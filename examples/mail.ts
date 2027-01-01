import { Handler } from "../src";

export const handler: Handler.Mail = (event) => {
    const message = event.messages[0];
    return {
        statusCode: 200,
        body: message?.headers.find((header) => header.name === "Subject")?.values.join(", ") || "",
    };
};

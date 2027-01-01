export namespace YandexForms {
    type Question = {
        slug: string;
        answer_type: {
            slug: string; // TODO should be enum, e.g. answer_short_text
        };
    };

    type Answer = {
        value: unknown; // depends on the answer type
        question: Question;
    };

    export type Event = {
        id: number;
        created: string;
        survey: {
            id: string;
        };
        data: Record<string, Answer>;
    };
}


export enum Language {
    TypeScript = 'TypeScript',
    Java = 'Java',
}

export interface GenerationOptions {
    url: string;
    language: Language;
    includeActions: boolean;
    includeDynamicLocators: boolean;
    ignoreSections: string;
}


import { GoogleGenAI } from '@google/genai';
import { GenerationOptions } from '../types';

if (!process.env.API_KEY) {
    throw new Error('API_KEY environment variable not set');
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

function buildPrompt(options: GenerationOptions): string {
    const {
        url,
        language,
        includeActions,
        includeDynamicLocators,
        ignoreSections,
    } = options;

    let prompt = `
You are an expert automation engineer specializing in Playwright. Your task is to generate a complete and accurate Page Object Model (POM) from a given URL.

**URL to analyze:** ${url}

**Framework:** Playwright
**Language:** ${language}

**Instructions:**
1.  Thoroughly analyze the DOM structure of the provided URL to understand its components and layout.
2.  Identify all key user-interactive elements: buttons, links, input fields (text, email, password, number, etc.), textareas, dropdowns/selects, checkboxes, and radio buttons.
3.  Generate robust and maintainable locators for these elements. Prioritize user-facing locators like roles, text, placeholders, and labels. Use test IDs if they are present. Avoid brittle locators like auto-generated, dynamic CSS classes or absolute XPath.
4.  The output must be a single, clean code block containing the complete Page Object class.
5.  Follow language-specific conventions:
    - **TypeScript:** Use the 'playwright/test' package for 'Page' and 'Locator' types. Use private readonly properties for locators and public methods for actions.
    - **Java:** Use 'com.microsoft.playwright.*' imports. Use private final fields for locators and public methods for actions. The class should have a 'Page' instance variable and a constructor to initialize it.
6.  The class name should be descriptive and based on the page's title or purpose, ending with "Page" (e.g., "LoginPage", "HomePage").
`;

    if (includeActions) {
        prompt += `
7.  **Include Page Actions/Methods:** Create intuitive, well-named methods in the class to interact with the elements. For example, \`async fillUsername(username: string)\` or \`public void clickLoginButton()\`. For navigation actions (like clicks that load a new page), the method should return \`Promise<void>\` in TypeScript and \`void\` in Java.
`;
    }

    if (includeDynamicLocators) {
        prompt += `
8.  **Include Dynamic/Parameterized Locators:** Identify patterns for dynamic elements (e.g., items in a list, rows in a table). Create methods that accept parameters (like text, an ID, or an index) to locate these specific elements and return a Locator. For example, \`getProductByName(name: string): Locator\` or \`public Locator getRowByText(String text)\`.
`;
    }

    if (ignoreSections.trim()) {
        prompt += `
9.  **Ignore Sections:** CRITICAL - Do not generate any locators or methods for any elements found within the following CSS selectors: \`${ignoreSections}\`. This is useful for ignoring headers, footers, or navigation bars if requested.
`;
    }
  
    prompt += `
10. Do not include any explanations, comments, or surrounding text outside the final code block. Just generate the code.
`;

    return prompt;
}

function parseCodeFromResponse(responseText: string): string {
    const codeBlockRegex = /```(?:\w+)?\s*([\s\S]+?)\s*```/;
    const match = responseText.match(codeBlockRegex);
    if (match && match[1]) {
        return match[1].trim();
    }
    // Fallback if no code block is found, return the whole text.
    return responseText.trim();
}


export const generatePom = async (options: GenerationOptions): Promise<string> => {
    const prompt = buildPrompt(options);
  
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: prompt,
        });
    
        const code = parseCodeFromResponse(response.text);
        if (!code) {
            throw new Error('Failed to generate code. The model returned an empty response.');
        }
        return code;

    } catch (error) {
        console.error('Error calling Gemini API:', error);
        throw new Error('Failed to communicate with the AI model. Please check your API key and network connection.');
    }
};

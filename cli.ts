#!/usr/bin/env node

import { Language, GenerationOptions } from './types';
import { generatePom } from './services/geminiService';

/**
 * Prints the CLI help message to the console.
 */
function printHelp(): void {
    console.log(`
Smart Page Object Model (POM) Generator CLI

An intelligent tool that generates a POM for Playwright from a URL.

Usage:
  node cli.ts --url <URL> [options]

Required Arguments:
  --url <string>              The full URL of the page to analyze.

Options:
  --language <TypeScript|Java>  The output language for the POM.
                              (Default: TypeScript)

  --includeActions <true|false> Generate action methods like .clickLogin()
                              (Default: true)

  --includeDynamicLocators <true|false> Generate methods for dynamic elements.
                                      (Default: false)

  --ignoreSections <string>   A comma-separated list of CSS selectors to ignore.
                              (e.g., "#header,.footer")

  --help                      Display this help message.

Examples:
  # Generate a simple TypeScript POM
  node cli.ts --url "https://github.com/login"

  # Generate a Java POM
  node cli.ts --url "https://example.com" --language Java

  # Generate a POM without action methods
  node cli.ts --url "https://example.com" --includeActions false

  # Generate a POM with dynamic locators for a table
  node cli.ts --url "https://example.com/products" --includeDynamicLocators true

  # Generate a POM ignoring the header and footer sections
  node cli.ts --url "https://example.com" --ignoreSections "#main-header,.site-footer"

  # A complex example for a Java POM, ignoring sections and including dynamic locators
  node cli.ts --url "https://shopping.example.com" --language Java --includeDynamicLocators true --ignoreSections "nav,.promo-banner"
`);
}

/**
 * A simple argument parser for the CLI.
 * @param {string[]} args - Command-line arguments from process.argv.
 * @returns {Record<string, string | boolean>} - A map of parsed arguments.
 */
function parseArgs(args: string[]): Record<string, string | boolean> {
    const parsedArgs: Record<string, string | boolean> = {};
    for (let i = 0; i < args.length; i++) {
        const arg = args[i];
        if (arg.startsWith('--')) {
            const key = arg.substring(2);
            const nextArg = args[i + 1];
            if (nextArg && !nextArg.startsWith('--')) {
                parsedArgs[key] = nextArg;
                i++; // Skip the next argument since it's a value
            } else {
                parsedArgs[key] = true; // Treat it as a boolean flag
            }
        }
    }
    return parsedArgs;
}

/**
 * The main function to run the CLI.
 */
async function main(): Promise<void> {
    // Slice off 'node' and the script name
    const args = process.argv.slice(2);
    const parsedArgs = parseArgs(args);

    if (parsedArgs.help || args.length === 0) {
        printHelp();
        return;
    }

    if (!parsedArgs.url || typeof parsedArgs.url !== 'string') {
        console.error('Error: The --url argument is required.');
        console.error('Example: --url "https://example.com"');
        process.exit(1);
    }

    // Build the options object from parsed arguments, with defaults
    const options: GenerationOptions = {
        url: parsedArgs.url,
        language:
      String(parsedArgs.language).toLowerCase() === 'java'
          ? Language.Java
          : Language.TypeScript,
        includeActions: parsedArgs.includeActions ? String(parsedArgs.includeActions) === 'true' : true,
        includeDynamicLocators: parsedArgs.includeDynamicLocators ? String(parsedArgs.includeDynamicLocators) === 'true' : false,
        ignoreSections: (parsedArgs.ignoreSections as string) || '',
    };

    try {
        console.log(`\n🤖 Analyzing ${options.url}...\n`);
        const code = await generatePom(options);
        console.log(code);
    } catch (error) {
        console.error('\n❌ An error occurred during generation:');
        if (error instanceof Error) {
            console.error(error.message);
        } else {
            console.error('An unknown error occurred.');
        }
        process.exit(1);
    }
}

// Ensure the script runs only in a Node.js environment
if (typeof process !== 'undefined' && process.argv) {
    main().catch((e) => {
        console.error(e);
        process.exit(1);
    });
}

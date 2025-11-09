import * as fs from 'fs';
import * as path from 'path';
import Papa from 'papaparse';

/**
 * Reads expected menu texts from a CSV file.
 * @param dirname - Directory where the CSV file is located.
 * @param filename - Name of the CSV file.
 * @returns Array of expected menu texts.
 */
export async function readExpectedTextsFromCSV(dirname: string, filename: string): Promise<string[]> {
    const filePath = path.resolve(dirname, filename);
    const fileContent = fs.readFileSync(filePath, 'utf8');

    const parsed = Papa.parse<string[]>(fileContent, {
        header: true,
        skipEmptyLines: true,
    });

    return parsed.data.map(row => row['Expected Menu Text'].trim());
}

/**
 * Store in key value pairs. retrieve by key.
 * @param dirname 
 * @param filename 
 * @param searchKey 
 * @returns 
 */
export async function readValueByKey(dirname: string, filename: string, searchKey: string): Promise<string | null> {
    const filePath = path.resolve(dirname, filename);
    const fileContent = fs.readFileSync(filePath, 'utf8');

    const parsed = Papa.parse<string[]>(fileContent, {
        header: false,          // No headers, treat all rows as arrays
        skipEmptyLines: true,
    });

    for (const row of parsed.data) {
        const key = row[0];     // First column
        const value = row[1];   // Second column
        if (key && value && key.trim() === searchKey.trim()) {
            return value.trim(); // Return the matching value
        }
    }

    return null;
}

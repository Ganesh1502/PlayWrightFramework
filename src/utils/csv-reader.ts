import fs from 'fs';
import path from 'path';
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

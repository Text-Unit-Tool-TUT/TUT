import fs from 'fs';
import os from 'os';
import path from 'path';

/**
 * Save a file upload into the specified path.
 */
export async function saveJson(json: unknown, filePath: string): Promise<void> {
  await fs.promises.mkdir(path.dirname(filePath), { recursive: true });
  await fs.promises.writeFile(filePath, JSON.stringify(json));
}

/**
 *
 * Create a temp folder and returns it path.
 */
export async function createTempFolder(): Promise<string> {
  // Create the directory if needed
  const dirPath = path.join(os.tmpdir(), 'tut');
  await fs.promises.mkdir(dirPath, { recursive: true });
  return dirPath;
}

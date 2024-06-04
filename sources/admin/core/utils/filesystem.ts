import fs from 'fs';
import path from 'path';

/**
 * Save a file upload into the specified path.
 */
export async function saveJson(json: unknown, filePath: string): Promise<void> {
  await fs.promises.mkdir(path.dirname(filePath), { recursive: true });
  await fs.promises.writeFile(filePath, JSON.stringify(json));
}

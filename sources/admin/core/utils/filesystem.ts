import archiver from 'archiver';
import fs from 'fs';
import path from 'path';

/**
 * Save a file upload into the specified path.
 */
export async function saveJson(json: unknown, filePath: string): Promise<void> {
  await fs.promises.mkdir(path.dirname(filePath), { recursive: true });
  await fs.promises.writeFile(filePath, JSON.stringify(json));
}

/**
   * Save a buffer into a temp folder.
   *
   * @param buffer The buffer to save
     @param prefix The path prefix where to store the file
   * @param filename The name of the file
   * @returns the absolute path of the image (relative to the / on the FS)
   */
export async function saveBuffer(buffer: ArrayBuffer, filePath: string): Promise<string> {
  // Create the directory if needed
  await fs.promises.mkdir(path.dirname(filePath), { recursive: true });

  // write the file and return its path
  return new Promise<string>((resolve, reject) => {
    const stream = fs.createWriteStream(filePath);
    stream.on('finish', () => resolve(filePath));
    stream.on('error', (e: Error) => reject(e));
    stream.write(buffer);
    stream.end();
  });
}

export async function zipFolder(folderPath: string, filePath: string): Promise<void> {
  return new Promise<void>(async (resolve, reject) => {
    // create the target folder if needed
    await fs.promises.mkdir(path.dirname(filePath), { recursive: true });

    const output = fs.createWriteStream(filePath);
    const archive = archiver('zip');
    output.on('close', () => {
      resolve();
    });
    archive.on('error', (err: Error) => {
      reject(err);
    });

    archive.pipe(output);
    archive.directory(folderPath, false);

    archive.finalize();
  });
}

export async function folderExists(foldertPath: string): Promise<boolean> {
  return new Promise((resolve) => {
    fs.lstat(foldertPath, (error, stats) => {
      if (error || !stats) resolve(false);
      else resolve(stats.isDirectory());
    });
  });
}

export async function rename(source: string, dest: string): Promise<void> {
  // create the target folder if needed
  await fs.promises.mkdir(path.dirname(dest), { recursive: true });
  await fs.promises.rename(source, dest);
}

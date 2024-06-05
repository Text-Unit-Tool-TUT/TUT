import { createWriteStream } from 'fs';
import { mkdir } from 'fs/promises';
import path from 'node:path';
import unzipper, { CentralDirectory } from 'unzipper';
import XLSX from 'xlsx';

import config from '../../../keystone';
import { MODEL_NAMES_STR } from '../../types';

export const getOriginalFileDirectory = async (dataFileName: string) => {
  if (config.storage?.originalData && config.storage?.originalData.kind === 'local') {
    // check file type
    const dataFilePath = path.join(config.storage.originalData.storagePath, dataFileName);

    const ext = path.extname(dataFileName);
    console.log(ext);
    switch (ext) {
      case '.tgz':
      case '.gzip':
      case '.zip':
        return await unzipper.Open.file(dataFilePath);
      default:
        throw new Error('Original data file must be a zip file');
    }
  }
  throw new Error('Local storage not configured in Keystone');
};

export const readOriginalFile = async (dataFileName: string) => {
  const directory = await getOriginalFileDirectory(dataFileName);
  const dataFile = directory.files.find(
    (f) => f.type === 'File' && ['data.xlsx', 'data.ods'].includes(f.path),
  );
  if (dataFile) {
    return { data: XLSX.read(await dataFile.buffer(), { sheets: MODEL_NAMES_STR }), directory };
  } else {
    throw new Error(`The original data archive does not include data.xlsx not data.ods file`);
  }
};

export async function extractMediaFile(
  directory: CentralDirectory,
  dataSetId: string,
  filepath: string,
) {
  if (config.storage?.media && config.storage?.media.kind === 'local') {
    const mediaOutDirectory = path.join(config.storage.media.storagePath, dataSetId);
    const mediaFile = directory.files.find((f) => f.type === 'File' && f.path === filepath);
    if (mediaFile) {
      const outPath = path.join(mediaOutDirectory, filepath);

      await mkdir(path.dirname(outPath), { recursive: true });
      console.log(`write media to ${outPath}`);
      const writeStream = mediaFile.stream().pipe(createWriteStream(outPath));
      return new Promise((resolve, reject) => {
        writeStream
          .on('finish', () => resolve(true))
          .on('error', (err) =>
            reject(`Failed to write media ${mediaFile}: ${JSON.stringify(err)}`),
          );
      });
    }
  }
  return false;
}

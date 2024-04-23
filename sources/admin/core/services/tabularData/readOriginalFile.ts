import { last } from 'lodash';
import path from 'node:path';
import XLSX from 'xlsx';

import config from '../../../keystone';
import { MODEL_NAMES_STR } from '../../types';

export const readOriginalFile = (dataFileName: string) => {
  if (config.storage?.originalData && config.storage?.originalData.kind === 'local') {
    // check file type
    const dataFilePath = path.join(config.storage.originalData.storagePath, dataFileName);

    const ext = last(dataFileName.split('.'));
    switch (ext) {
      case 'zip':
        //TODO
        return null;
      case 'xlsx':
      case 'ods':
        return XLSX.readFile(dataFilePath, { sheets: MODEL_NAMES_STR });
    }
  }
  return null;
};

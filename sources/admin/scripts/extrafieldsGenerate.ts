import datasetManager from '../core/services/data/Dataset';
import { writeExtraFieldSchemaFile } from '../core/services/tabularData/extraFieldsSerialisation';

async function run() {
  try {
    console.log('ExtraFields: generating...');
    const dataSets = await datasetManager.listAll();
    writeExtraFieldSchemaFile(dataSets);
    console.log('ExtraFields: done');
  } catch (error) {
    console.error(error);
    process.exit();
  } finally {
    process.exit();
  }
}

run();

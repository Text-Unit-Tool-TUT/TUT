import { DatasetManager } from '../core/services/data/Dataset';
import { writeExtraFieldSchemaFile } from '../core/services/tabularData/extraFieldsSerialisation';

async function run() {
  try {
    console.log('ExtraFields: generating...');
    const dataSetManager = new DatasetManager();
    const dataSets = await dataSetManager.listAll();
    writeExtraFieldSchemaFile(dataSets);
    console.log('ExtraFields: done');
  } catch (error) {
    console.error(error);
    process.exit(1);
  } finally {
    process.exit();
  }
}

run();

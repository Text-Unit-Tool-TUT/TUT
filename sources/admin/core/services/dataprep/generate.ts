import { toBoolean, toDate, toNumber, toString } from '@ouestware/type-utils';
import { downloadZip } from 'client-zip';
import { parse } from 'csv-parse';
import ExcelJS from 'exceljs';
import { isArray, isNil } from 'lodash';
import { FileWithPath } from 'react-dropzone';

import {
  CollectionCsv,
  DataprepFieldType,
  DocumentCsv,
  MediaCsv,
  ModelNameType,
  SourceCsv,
  TUT_MODELS,
  TextUnitCsv,
} from '../../types';

export async function generateArchive(
  files: FileWithPath[],
  fields: DataprepFieldType[],
  mapping: Record<ModelNameType, Record<string, string>>,
) {
  const schema = fields.reduce(
    (acc, field) => {
      acc[field.id] = field;
      return acc;
    },
    {} as Record<string, DataprepFieldType>,
  );

  // Create index for each entity type
  const textUnits: Record<string, TextUnitCsv> = {};
  const documents: Record<string, DocumentCsv> = {};
  const collections: Record<string, CollectionCsv> = {};
  const sources: Record<string, SourceCsv> = {};
  const medias: Record<string, MediaCsv> = {};

  // Get fields for each entity
  const tuFields = getEntityFields('TextUnit', mapping, schema);
  const docFields = getEntityFields('Document', mapping, schema);
  const collFields = getEntityFields('Collection', mapping, schema);
  const srcFields = getEntityFields('Source', mapping, schema);
  const mediaFields = getEntityFields('Media', mapping, schema);

  const records = await readCsvFiles(files);
  records.forEach(async (record) => {
    const collection = mapData(record, collFields) as CollectionCsv;
    collections[collection.id] = collection;

    const document = mapData(record, docFields) as DocumentCsv;
    // add foreign collection to the document
    if (collection) document.collection_id = collection.id;
    documents[document.id] = document;

    const source = mapData(record, srcFields) as SourceCsv;
    sources[source.id] = source;

    const media = mapData(record, mediaFields) as MediaCsv;
    medias[media.id] = media;

    const textUnit = mapData(record, tuFields) as TextUnitCsv;
    // add foreign keys to the text unit
    textUnit.document_id = document.id;
    if (source) textUnit.source_id = source.id;
    if (media) textUnit.media_ids = [media.id];
    textUnits[textUnit.id] = textUnit;
  });

  const workbook = new ExcelJS.Workbook();
  await addDataToWorkSheet(workbook.addWorksheet('TextUnit'), tuFields, textUnits);
  await addDataToWorkSheet(workbook.addWorksheet('Document'), docFields, documents);
  await addDataToWorkSheet(workbook.addWorksheet('Source'), srcFields, sources);
  await addDataToWorkSheet(workbook.addWorksheet('Collection'), collFields, collections);
  await addDataToWorkSheet(workbook.addWorksheet('Media'), mediaFields, medias);

  return await downloadZip([
    { name: 'data.xlsx', input: new Blob([await workbook.xlsx.writeBuffer()]) },
  ]).blob();
}

function addDataToWorkSheet<T extends Record<string, any>>(
  sheet: ExcelJS.Worksheet,
  fields: Record<string, { type: DataprepFieldType; csvField?: string; extraField: boolean }>,
  data: Record<string, T>,
) {
  // write the header
  sheet.addRow(
    Object.keys(fields).map((key) => {
      if (!fields[key].extraField) return key;

      const fieldSchema = fields[key].type;
      return `${key}:${fieldSchema.type}${fieldSchema.separator ? `[]` : ''}`;
    }),
  );

  // Write each row
  Object.values(data).forEach((row) => {
    sheet.addRow(
      Object.keys(fields).map((key) => {
        const field = fields[key];
        const value = row[key];
        return field.type.separator && isArray(value) ? value.join('|') : value;
      }),
    );
  });
}

/**
 * Given an entity type, it computes the list of fields that required by TUT.
 * For each field it returns its type defintion and its CSV mapping if it exists
 */
function getEntityFields(
  entity: ModelNameType,
  mapping: Record<ModelNameType, Record<string, string>>,
  schema: Record<string, DataprepFieldType>,
) {
  const headers: Record<
    string,
    { type: DataprepFieldType; csvField?: string; extraField: boolean }
  > = {};

  // TUT Entity definition
  const entityDef = TUT_MODELS.find((e) => e.id === entity);
  if (!entityDef) throw new Error(`Unknown entity ${entity}`);
  // Entity mapping (which adds custom fields)
  const entityMapping = mapping[entity];

  entityDef.fields.forEach((field) => {
    headers[field.id] = { type: field, extraField: false, csvField: entityMapping[field.id] };
  });
  entityDef.foreignFields?.forEach((field) => {
    headers[field.id] = { type: field, extraField: false, csvField: entityMapping[field.id] };
  });

  Object.entries(entityMapping).forEach(([tutField, csvField]) => {
    if (!headers[tutField]) {
      headers[tutField] = { type: schema[csvField], extraField: true, csvField };
    }
  });

  return headers;
}

/**
 * Given a row, the fields definition and the mapping, it build the object.
 */
function mapData<T extends Object>(
  data: Record<string, unknown>,
  fields: Record<string, { type: DataprepFieldType; csvField?: string; extraField: boolean }>,
) {
  const result: Record<string, unknown> = {};
  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    if (field.csvField) {
      if (!field.type.optional && isNil(data[field.csvField]))
        throw new Error(`Missing required field ${key}`);

      const raw = data[field.csvField];
      const fieldType = field.type;
      switch (fieldType.type) {
        case 'float':
        case 'integer':
          result[key] = fieldType.separator
            ? toString(raw)?.split(fieldType.separator).map(toNumber)
            : toNumber(raw);
          break;
        case 'boolean':
          result[key] = fieldType.separator
            ? toString(raw)?.split(fieldType.separator).map(toBoolean)
            : toBoolean(raw);
          break;
        case 'datetime':
        case 'date':
          result[key] = fieldType.separator
            ? toString(raw)
                ?.split(fieldType.separator)
                .map((v) => toDate(v, fieldType.format)?.toISO())
            : toDate(raw, fieldType.format)?.toISO();
          break;
        default:
          result[key] = fieldType.separator
            ? toString(raw)?.split(fieldType.separator).map(toString)
            : toString(raw);
          break;
      }
    }
  });
  return result as T;
}

async function readCsvFiles(files: FileWithPath[]) {
  const records: Array<Record<string, unknown>> = [];
  await Promise.all(
    files.map((file) => {
      return new Promise(async (resolve, reject) => {
        const fileContent = await file.text();
        const parser = parse(fileContent, {
          delimiter: ',',
          columns: true,
          relax_quotes: true,
        });
        parser.on('data', async (data: Record<string, unknown>) => {
          records.push(data);
        });
        parser.on('end', resolve);
        parser.on('error', reject);
      });
    }),
  );
  return records;
}

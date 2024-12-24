import {
  countOccurrences,
  isBoolean,
  isDate,
  isFloat,
  isInteger,
  isLink,
  toString,
} from '@ouestware/type-utils';
import { parse } from 'csv-parse';
import { head, isNil, max } from 'lodash';

import { DataprepFieldType } from '../../types';

/**
 * Check if the value is not nil or empty.
 */
export function isNotNilOrEmpty(value: unknown): boolean {
  return !isNil(value) && toString(value) !== '';
}

/**
 * Compute the CSV column's definition.
 */
export async function computeFieldsFromCsv(file: File): Promise<DataprepFieldType[]> {
  type Rec = Record<string, unknown>;
  const sampleSize = 200;
  const fileContent = await file.text();
  const records = await new Promise<Rec[]>((resolve, reject) => {
    const results: Rec[] = [];
    const parser = parse(fileContent, {
      delimiter: ',',
      columns: true,
      relax_quotes: true,
    });

    let resolved = false;

    parser.on('data', async (data: Rec) => {
      if (results.length < sampleSize) {
        results.push(data);
      }
      if (results.length >= sampleSize) {
        parser.destroy();
        if (!resolved) {
          resolved = true;
          resolve(results);
        }
      }
    });

    parser.on('end', () => {
      if (!resolved) {
        resolved = true;
        resolve(results);
      }
    });

    parser.on('error', (err: Error) => {
      if (!resolved) {
        resolved = true;
        reject(err);
      }
    });
  });

  return inferFields(records);
}

export function inferFields(records: Record<string, unknown>[]): Array<DataprepFieldType> {
  const valuesPerName = records.reduce(
    (acc: Record<string, Array<unknown>>, record: Record<string, unknown>) => {
      Object.keys(record).forEach((key) => {
        if (!acc[key]) acc[key] = [];
        acc[key].push(record[key]);
      });
      return acc;
    },
    {},
  );

  return Object.keys(valuesPerName).map((key): DataprepFieldType => {
    let values = valuesPerName[key];

    // Check if the values are multi value and get the separator.
    const separator = checkIsMultiValue(values) ?? undefined;
    // if it is, we only need the first value to infer the type.
    if (separator) values = values.map((v) => head(`${v}`.split(separator)));

    // Check if the values are optional
    const isOptional = checkIsOptional(values);

    // Remove empty values to infer the type.
    values = values.filter(isNotNilOrEmpty);

    if (values.length) {
      if (values.every((v) => isInteger(v))) {
        return { id: key, type: 'integer', separator, optional: isOptional };
      }
      if (values.every((v) => isFloat(v))) {
        return { id: key, type: 'float', separator, optional: isOptional };
      }
      if (values.every((v) => isBoolean(v))) {
        return { id: key, type: 'boolean', separator, optional: isOptional };
      }
      if (values.every((v) => isLink(v))) {
        return { id: key, type: 'url', separator, optional: isOptional };
      }
      const dateFormat = values
        .map((v) => isDate(v))
        .reduce((acc, format, index) => {
          if (index === 0) return format;
          if (format === acc) return acc;
          return undefined;
        }, undefined);
      if (dateFormat) {
        return { id: key, type: 'datetime', format: dateFormat, separator, optional: isOptional };
      }

      // Checking for text content, ie. a text where the majority is long and with at least one big element.
      const valuesLength = values.map((v) => `${v}`.length);
      const maxLength = max(valuesLength) || 0;
      if (maxLength > 500 && valuesLength.filter((v) => v > 100).length > 0.5 * values.length) {
        return {
          id: key,
          type: 'content',
          optional: isOptional,
          separator,
        };
      }
    }

    return { id: key, type: 'text', separator, optional: isOptional };
  });
}

/**
 * Check if the array value is optional.
 */
function checkIsOptional(values: unknown[]): boolean {
  return values.some((v) => !isNotNilOrEmpty(v));
}

/**
 * Check if the array value is a multi value.
 */
function checkIsMultiValue(values: unknown[]): string | null {
  const valuesSize = values.length;
  const separators = ['|', '¤', ';'];
  for (const separator of separators) {
    const totalCount = values
      .map((v) => countOccurrences(`${v}`, separator))
      .reduce((acc, count) => acc + count, 0);
    if (totalCount > valuesSize * 0.8) return separator;
  }
  return null;
}

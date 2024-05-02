import { type Client } from '@elastic/elasticsearch';
import { faker } from '@faker-js/faker';

import { Dataset, TextUnit } from '../types';
import { fakeTextUnit, fakeTextUnits } from '../utils/data';
import { wait } from '../utils/promises';

/**
 * [jacomyal]
 * The ES client cannot work in a browser environment, apparently.
 * Let's fake it 'til we can make it, then...
 */

export function getESClient(): Client {
  return null as unknown as Client;
  // return new Client({
  //   node: 'localhost:9200',
  // });
}

export async function searchTextsUnits(
  _client: Client,
  _input: {
    dataset: string;
    query: string;
  },
): Promise<TextUnit[]> {
  // const { dataset, query } = input;
  // const {
  //   hits: { hits },
  // } = await client.search<TextUnit>({
  //   q: query,
  //   index: `${dataset}_textunit`,
  // });
  //
  // return hits.flatMap((d) => (d._source ? [d._source] : []));

  await wait(100);
  return fakeTextUnits(10);
}

export async function loadTextUnit(
  _client: Client,
  input: {
    dataset: string;
    unitId: string;
  },
): Promise<TextUnit> {
  // const { dataset, unitId } = input;
  // const { _source } = await client.get<TextUnit>({
  //   id: unitId,
  //   index: `${dataset}_textunit`,
  // });
  //
  // if (!_source) throw new Error(`TextUnit with id ${unitId} not found in dataset ${dataset}.`);
  //
  // return _source;
  await wait(100);
  return {
    ...fakeTextUnit(),
    id: input.unitId,
  };
}

export async function loadDatasets(_client: Client): Promise<Dataset[]> {
  await wait(100);
  return faker.word
    .words({ count: { min: 1, max: 8 } })
    .split(' ')
    .map((id) => ({
      id,
      label: id,
      textUnitsCount: faker.number.int({ min: 17, max: 134687 }),
    }));
}

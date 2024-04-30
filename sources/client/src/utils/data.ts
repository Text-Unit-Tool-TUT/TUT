import { faker } from '@faker-js/faker';
import { random, times } from 'lodash';

import { TextUnit } from '../types';

export function fakeTextUnit(): TextUnit {
  return {
    id: faker.string.uuid(),
    label: faker.lorem.sentence(),
    tags:
      Math.random() > 0.1 ? faker.word.words({ count: { min: 1, max: 8 } }).split(' ') : undefined,
    content: faker.lorem.paragraphs({ min: 4, max: 8 }),
    vector: times(96, () => random(-120, 120)),
    source: 'some_source',
    document: 'some_document',
  };
}
export function fakeTextUnits(count: number): TextUnit[] {
  return times(count, fakeTextUnit);
}

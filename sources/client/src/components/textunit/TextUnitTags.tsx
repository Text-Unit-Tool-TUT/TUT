import { FC } from 'react';
import AsyncSelect from 'react-select/async';

import { TextUnitEs } from '../../types';
import Badge from '../utils/Badge';

interface TextUnitTagsProps {
  datasetSlug: string;
  textUnit: TextUnitEs;
}

export const TextUnitTags: FC<TextUnitTagsProps> = ({ textUnit }) => {
  return (
    <div>
      {textUnit.tags.map((t) => (
        <Badge key={t} value={t} />
      ))}
    </div>
  );
};

export const TextUnitTagsEdit: FC<TextUnitTagsProps> = ({ textUnit }) => {
  const values = textUnit.tags.map((t) => ({ value: t, label: t }));
  return (
    <AsyncSelect
      isMulti
      defaultOptions={values}
      loadOptions={async (input) => {
        console.log(input);
        return [];
      }}
    />
  );
};

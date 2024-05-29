import { flatMap, map, noop } from 'lodash';
import { FC, Fragment, ReactNode, useMemo } from 'react';

import { useDatasetContext } from '../../core/context';
import { DataSetEs, Filter } from '../../types';
import { ContentFacet } from './facets/ContentFacet';
import { DateFacet } from './facets/DateFacet';
import { NumberFacet } from './facets/NumberFacet';
import { TextFacet } from './facets/TextFacet';

function getCategoryLabel(dataset: DataSetEs, category: string): string {
  const fixedCaseCategory = category.charAt(0).toLowerCase() + category.slice(1);
  return (
    (dataset[`${fixedCaseCategory}Label` as keyof DataSetEs] as string | undefined) || category
  );
}

const Facets: FC<{ filters: Record<string, Filter> }> = ({ filters }) => {
  const { dataset } = useDatasetContext();
  const facets = useMemo(
    () =>
      flatMap(dataset.extraFieldsSchema, (collection, category) =>
        map(collection, ({ type, multiple }, field) => ({
          type,
          multiple,
          field,
          category,
          label: `${getCategoryLabel(dataset, category)} ${field.replace(/_/g, ' ')}`,
        })),
      ),
    [dataset],
  );

  return (
    <>
      {facets.map((facet) => {
        let filter: Filter | undefined = filters[facet.field];
        if (filter && filter.type !== facet.type) filter = undefined;

        let facetComponent: ReactNode;

        switch (facet.type) {
          case 'number':
            facetComponent = <NumberFacet id={facet.field} onChange={noop} />;
            break;
          case 'date':
            facetComponent = <DateFacet id={facet.field} onChange={noop} />;
            break;
          case 'text':
            facetComponent = <TextFacet id={facet.field} onChange={noop} />;
            break;
          default:
          case 'content':
            facetComponent = <ContentFacet id={facet.field} onChange={noop} />;
            break;
        }

        return (
          <Fragment key={facet.field}>
            <h3 className="fs-5 mt-3">{facet.label}</h3>
            {facetComponent}
          </Fragment>
        );
      })}
    </>
  );
};

export default Facets;

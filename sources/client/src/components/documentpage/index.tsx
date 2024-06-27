import cx from 'classnames';
import { findKey, keyBy } from 'lodash';
import { FC, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useParams } from 'react-router';
import { Link } from 'react-router-dom';
import { useLoaderData } from 'react-router-typesafe';

import { useDatasetContext } from '../../core/context';
import { getDatasetURL } from '../../core/router';
import TextUnitMeta from '../data/TextUnitMeta';
import NavBar from '../layout/NavBar';
import { documentPageLoader } from './documentPageLoader';

const DocumentPage: FC = () => {
  const { dataset } = useDatasetContext();
  const { unitId } = useParams();
  const unitRefs = useRef<Record<string, HTMLParagraphElement>>({});
  const [focusedTextUnit, setFocusedTextUnit] = useState<string | undefined>(undefined);
  const {
    document: { document: doc, textUnits },
  } = useLoaderData<typeof documentPageLoader>();
  const textUnitsDict = useMemo(() => keyBy(textUnits, 'id'), [textUnits]);

  const onScroll = useCallback(() => {
    const id = findKey(unitRefs.current, (dom) => {
      const rect = dom.getBoundingClientRect();
      const height = window.innerHeight || document.documentElement.clientHeight;
      const notVisible = rect.top > height / 2 || rect.bottom < height / 2;

      return !notVisible;
    });

    if (id) setFocusedTextUnit(id);
  }, []);

  useEffect(() => {
    if (unitId && unitRefs.current[unitId]) {
      unitRefs.current[unitId].scrollIntoView({ behavior: 'instant', block: 'center' });
      onScroll();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unitId]);

  useEffect(() => {
    onScroll();
    document.addEventListener('scroll', onScroll, true);
    return () => {
      document.removeEventListener('scroll', onScroll, true);
    };
  }, [onScroll]);

  return (
    <>
      <NavBar fluid currentPage="datasets" />

      <header className="container-fluid my-4">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <Link to="/">root</Link>
            </li>
            <li className="breadcrumb-item">
              <Link to={getDatasetURL(dataset.slug)}>{dataset.name}</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              {doc.label}
            </li>
          </ol>
        </nav>
      </header>

      <div className="split-view">
        <div className="selection-col">
          <div className="panel rtl">
            <div className="ltr">
              {focusedTextUnit && textUnitsDict[focusedTextUnit] && (
                <TextUnitMeta
                  datasetSlug={dataset.slug}
                  textUnit={textUnitsDict[focusedTextUnit]}
                  noDocumentBadge
                />
              )}
            </div>
          </div>
        </div>

        <div className="content-col">
          <header className="container my-4 px-0">
            <h1>{doc.label}</h1>
            <p className="fs-4">Collection: {doc.collection.label}</p>
          </header>

          <main className="container">
            <section className="row">
              {textUnits.map((textUnit) => (
                <p
                  key={textUnit.id}
                  className={cx(
                    'position-relative my-4 p-0',
                    textUnit.id !== focusedTextUnit && 'text-muted',
                  )}
                  ref={(dom) => {
                    if (dom) unitRefs.current[textUnit.id] = dom;
                  }}
                >
                  {textUnit.content}
                  {textUnit.id === focusedTextUnit && <div className="cursor"></div>}
                </p>
              ))}
            </section>
          </main>
        </div>
      </div>
    </>
  );
};

export default DocumentPage;

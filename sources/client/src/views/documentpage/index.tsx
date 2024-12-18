import cx from 'classnames';
import { findKey, keyBy } from 'lodash';
import { FC, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FaHome } from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router';
import { Link } from 'react-router-dom';
import { useLoaderData } from 'react-router-typesafe';

import TreeComponent from '../../components/TreeComponent';
import NavBar from '../../components/layout/NavBar';
import { TextUnit } from '../../components/textunit/TextUnit';
import { TextUnitMeta } from '../../components/textunit/TextUnitMeta';
import { useDatasetContext } from '../../core/context';
import { getDatasetURL } from '../../core/router';
import { getDatasetLabel } from '../../utils/translate';
import { arrayToTree } from '../../utils/tree';
import { documentPageLoader } from './documentPageLoader';

const DocumentPage: FC = () => {
  const navigate = useNavigate();
  const { dataset } = useDatasetContext();
  const { unitId } = useParams();
  const unitRefs = useRef<Record<string, HTMLDivElement>>({});
  const [focusedTextUnit, setFocusedTextUnit] = useState<string | undefined>(undefined);
  const {
    document: { document: doc, textUnits },
  } = useLoaderData<typeof documentPageLoader>();
  const textUnitsDict = useMemo(() => keyBy(textUnits, 'id'), [textUnits]);
  const textUnitsTree = useMemo(() => arrayToTree(textUnits), [textUnits]);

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

  useEffect(() => {
    if (focusedTextUnit)
      navigate(`/${dataset.slug}/document/${doc.id}/textunit/${focusedTextUnit}`, {
        replace: true,
      });
  }, [focusedTextUnit, navigate, dataset.slug, doc.id]);

  return (
    <>
      <NavBar fluid currentPage="datasets" />

      <header className="container-fluid my-4">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <Link to="/" title="TUT Welcome">
                <FaHome />
              </Link>
            </li>
            <li className="breadcrumb-item">
              <Link to={getDatasetURL(dataset.slug)}>{dataset.name}</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              {getDatasetLabel(dataset, 'Document')}: {doc.label || doc.id}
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
          <header className="container my-4 sticky-top top-0 bg-white py-2 title">
            <div className="row">
              <h1>{doc.label}</h1>
              <p className="fs-4 mb-0">
                {getDatasetLabel(dataset, 'Document')}: {doc.label || doc.id}
              </p>
            </div>
          </header>

          <main className="container">
            <section className="row">
              {textUnitsTree.children?.map((tree, i) => (
                <div key={i}>
                  <TreeComponent
                    tree={tree}
                    renderTextUnit={(textUnit) => (
                      <div
                        key={textUnit.id}
                        className={cx(
                          'position-relative p-0 m-0 my-4',
                          textUnit.id !== focusedTextUnit && 'text-muted',
                        )}
                        ref={(dom) => {
                          if (dom) unitRefs.current[textUnit.id] = dom;
                        }}
                      >
                        <TextUnit
                          datasetSlug={dataset.slug}
                          textUnit={textUnit}
                          noLinks
                          noSourceBadge
                          noDocumentBadge
                          noCollectionBadge
                          noTruncation
                        />
                        {textUnit.id === focusedTextUnit && <div className="cursor"></div>}
                      </div>
                    )}
                    renderList={({ children }) => (
                      <div className="border-start border-4 ps-3">{children}</div>
                    )}
                  />
                </div>
              ))}
            </section>
          </main>
        </div>
      </div>
    </>
  );
};

export default DocumentPage;

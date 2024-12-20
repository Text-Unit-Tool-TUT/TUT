import { FC, Fragment, useEffect, useState } from 'react';
import { BsPencilSquare } from 'react-icons/bs';

import { useAuth } from '../../core/auth';
import { useDatasetContext } from '../../core/context';
import { TextUnitEs } from '../../types';
import { checkAcl } from '../../utils/acl';
import Badge from '../Badge';
import { TextUnitTagsForm } from './TextUnitTagsForm';

export interface TextUnitTagsProps {
  datasetSlug: string;
  textUnit: TextUnitEs;
}

export const TextUnitTags: FC<TextUnitTagsProps> = ({ datasetSlug, textUnit }) => {
  const { dataset } = useDatasetContext();
  const { user } = useAuth();
  const [editMode, setEditMode] = useState(false);
  const [isEditor, setIsEditor] = useState(false);
  const [tags, setTags] = useState<string[]>([]);

  useEffect(() => {
    setEditMode(false);
    setTags(textUnit.tags);
  }, [datasetSlug, textUnit]);

  useEffect(() => {
    setIsEditor(checkAcl(user, dataset, 'editor'));
  }, [user, dataset]);

  if (tags.length === 0 && !user) return null;
  return (
    <div className="d-flex">
      {editMode ? (
        <TextUnitTagsForm
          datasetSlug={datasetSlug}
          textUnit={{ ...textUnit, tags }}
          onClose={(nTags) => {
            setEditMode(false);
            if (nTags) setTags(nTags);
          }}
        />
      ) : (
        <>
          {tags.map((t, index) => (
            <Fragment key={`${textUnit.id}-${t}-${index}`}>
              <Badge value={t} />
            </Fragment>
          ))}
          {isEditor && (
            <button
              className="btn btn-primary btn-sm badge rounded-pill d-inline"
              onClick={() => setEditMode((prev) => !prev)}
              title="Edit tags"
            >
              <BsPencilSquare className="me-1" /> Edit
            </button>
          )}
        </>
      )}
    </div>
  );
};

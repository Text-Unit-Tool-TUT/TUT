import { FC, useEffect, useState } from 'react';
import { BsPencilSquare } from 'react-icons/bs';

import { useAuth } from '../../core/auth';
import { TextUnitEs } from '../../types';
import Badge from '../Badge';
import { TextUnitTagsForm } from './TextUnitTagsForm';

export interface TextUnitTagsProps {
  datasetSlug: string;
  textUnit: TextUnitEs;
}

export const TextUnitTags: FC<TextUnitTagsProps> = ({ datasetSlug, textUnit }) => {
  const { user } = useAuth();
  const [editMode, setEditMode] = useState(false);
  const [tags, setTags] = useState<string[]>([]);

  useEffect(() => {
    setEditMode(false);
    setTags(textUnit.tags);
  }, [datasetSlug, textUnit]);

  if (tags.length === 0 && !user) return null;
  return (
    <div className="d-flex ">
      <div className="me-2 flex-grow-0">Tags :</div>
      <div className="flex-grow-1">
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
            {tags.map((t) => (
              <Badge key={t} value={t} />
            ))}
            {user !== null && (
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
    </div>
  );
};

import { Button } from '@keystone-ui/button';
import { useToasts } from '@keystone-ui/toast';
import { FC, useState } from 'react';

import { TableToTUTState } from '../../../../admin/pages/table-to-tut';
import { generateArchive } from '../../../services/dataprep/generate';
import { Loader } from '../../Loader';

export const GenerateForm: FC<TableToTUTState> = ({ files, fields, mapping }) => {
  const { addToast } = useToasts();
  const [dlLink, setDlLink] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  return (
    <div className="text-center">
      {!dlLink ? (
        <>
          <p>Click on the button below to generate the archive</p>
          <Button
            tone="active"
            onClick={async () => {
              try {
                setLoading(true);
                const blob = await generateArchive(files, fields, mapping);
                setDlLink(URL.createObjectURL(blob));
              } catch (e) {
                addToast({ title: 'Error', tone: 'negative', message: (e as Error).message });
              } finally {
                setLoading(false);
              }
            }}
          >
            Generate
          </Button>
        </>
      ) : (
        <>
          <p>
            <strong>Success !</strong> The archive has been generated. You can download it by
            clicking on the link below
          </p>
          <Button
            tone="positive"
            onClick={() => {
              const a = document.createElement('a');
              a.href = dlLink;
              a.download = 'dataset.zip';
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
            }}
          >
            Download
          </Button>
        </>
      )}
      {loading && <Loader message={'Generating TUT zip file...'} />}
    </div>
  );
};

import { Button } from '@keystone-ui/button';
import { useToasts } from '@keystone-ui/toast';
import { parse } from 'papaparse';
import { FC, useCallback, useState } from 'react';
import { FileWithPath, useDropzone } from 'react-dropzone';
import { FaRegTrashAlt } from 'react-icons/fa';

async function checkFileHeaders(files: readonly FileWithPath[]): Promise<undefined> {
  const headers = await Promise.all(
    files.map(
      (file: File) =>
        new Promise<string[]>((resolve) =>
          parse<string[]>(file, {
            header: false,
            preview: 1,
            complete({ data: [header] }) {
              resolve(header);
            },
          }),
        ),
    ),
  );

  const headersSet = new Set<string>();
  headers.forEach((header) => {
    headersSet.add(JSON.stringify(header));
  });

  if (headersSet.size > 1) throw new Error('All CSV must have the same header');
}

export const UploadForm: FC<{
  files: FileWithPath[];
  onSubmit: (files: readonly FileWithPath[]) => void | Promise<void>;
}> = ({ onSubmit, files }) => {
  const { addToast } = useToasts();
  const [isLoading, setIsLoading] = useState(false);
  const [draftFiles, setDraftFiles] = useState<FileWithPath[]>([...files]);
  const onDrop = useCallback((acceptedFiles: FileWithPath[]) => {
    setDraftFiles((prev) => [...prev, ...acceptedFiles]);
  }, []);
  const { getRootProps, getInputProps } = useDropzone({
    multiple: true,
    accept: { 'text/csv': ['.csv'] },
    onDrop,
  });

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setIsLoading(true);

        if (draftFiles.length > 0) {
          try {
            await checkFileHeaders(draftFiles);
            await onSubmit(draftFiles);
          } catch (e) {
            console.error(e);
            addToast({ title: 'Error', tone: 'negative', message: (e as Error).message });
          } finally {
            setIsLoading(false);
          }
        }
      }}
    >
      <div className="row sticky-top bg-white py-3 border-bottom mb-2">
        <div className="col-auto flex-grow-1 text-end">
          <Button
            type="reset"
            className="me-2"
            onClick={() => {
              setDraftFiles([]);
            }}
            tone="passive"
            isDisabled={draftFiles.length === 0}
          >
            Reset
          </Button>
          <Button type="submit" tone="active" isDisabled={!draftFiles.length || isLoading}>
            Next
          </Button>
        </div>
      </div>

      <div
        {...getRootProps()}
        style={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          border: '2px dashed #000',
          height: '50vh',
          minHeight: '400px',
        }}
      >
        <input {...getInputProps()} />
        <p>
          Drop here CSV files with <strong>the same header</strong>
        </p>
        {draftFiles.length > 0 && (
          <ul>
            {draftFiles.map((file: FileWithPath) => (
              <li key={file.path} className="d-flex align-items-center">
                <span>
                  {file.name} - {file.size} bytes{' '}
                </span>
                <button
                  className="btn btn-link text-danger"
                  title="Remove file"
                  onClick={(e) => {
                    e.stopPropagation();
                    setDraftFiles((prev) => prev.filter((f) => f.path !== file.path));
                  }}
                >
                  <FaRegTrashAlt size={'1.2em'} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </form>
  );
};

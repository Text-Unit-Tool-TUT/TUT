import { PageContainer } from '@keystone-6/core/admin-ui/components';
import { Box, Heading, Stack } from '@keystone-ui/core';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useCallback, useEffect, useState } from 'react';
import { FileWithPath } from 'react-dropzone';

import { Loader } from '../../core/components/Loader';
import { Breadcrumb, Step } from '../../core/components/dataprep/Breadcrumb';
import { FieldTypesForm } from '../../core/components/dataprep/FieldTypeForm';
import { UploadForm } from '../../core/components/dataprep/UploadForm';
import { GenerateForm } from '../../core/components/dataprep/mapping/GenerateForm';
import { MappingForm } from '../../core/components/dataprep/mapping/MappingForm';
import { computeFieldsFromCsv } from '../../core/services/dataprep';
import type { DataprepFieldType, ModelNameType } from '../../core/types';

export type TableToTUTState = {
  // currrent step in the process
  step: Step;
  // list of files that have been uploaded
  files: FileWithPath[];
  // list of fields extracted from the CSV and typed
  fields: DataprepFieldType[];
  // mapping between CSV columns and TUT schema (by entity)
  mapping: Record<ModelNameType, Record<string, string>>;
};

const initState: TableToTUTState = {
  step: 'upload',
  files: [],
  fields: [],
  mapping: {
    TextUnit: {},
    Document: {},
    Collection: {},
    Source: {},
    Media: {},
  },
};

export default function Table2TUT() {
  const [state, setState] = useState<TableToTUTState>({ ...initState });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setState({ ...initState });
  }, []);

  const uploadFiles = useCallback(
    async (files: readonly FileWithPath[]) => {
      setLoading(true);
      try {
        const fields = await computeFieldsFromCsv(files[0]);
        setState((state) => ({
          ...state,
          step: 'types',
          files: files.map((file) => file),
          fields: fields.filter((f) => f.id !== ''),
        }));
      } finally {
        setLoading(false);
      }
    },
    [setState],
  );

  const saveFields = useCallback((fields: Array<DataprepFieldType>) => {
    setState((state) => ({
      ...state,
      step: 'mapping',
      fields,
    }));
  }, []);

  const saveMapping = useCallback((mapping: TableToTUTState['mapping']) => {
    setState((state) => ({
      ...state,
      step: 'generate',
      mapping,
    }));
  }, []);

  return (
    <PageContainer header={<Heading type="h3">Table to TUT</Heading>}>
      <Stack gap="medium">
        <Stack gap="medium" style={{ marginTop: '2rem', padding: '1em' }}>
          <Breadcrumb
            selected={state.step}
            onChange={(s) => setState((prev) => ({ ...prev, step: s }))}
          />
          {state.step === 'upload' && (
            <Box>
              <p>
                You can upload multiple CSV files at once, as long as they have the same headers.
                Please drop below your CSV files.
              </p>

              <UploadForm onSubmit={uploadFiles} files={state.files} />
            </Box>
          )}
          {state.step === 'types' && (
            <Box>
              <p>
                We guessed the data types from the input CSV data. Please check that each field is
                properly typed before indexing the dataset.
              </p>
              <FieldTypesForm fields={Object.values(state.fields)} onSubmit={saveFields} />
            </Box>
          )}
          {state.step === 'mapping' && (
            <Box>
              <p>Do the mapping between your CSV columns and TUT schema</p>
              <MappingForm fields={state.fields} mapping={state.mapping} onSubmit={saveMapping} />
            </Box>
          )}
          {state.step === 'generate' && (
            <Box>
              <GenerateForm {...state} />
            </Box>
          )}
        </Stack>
      </Stack>
      {loading && <Loader message={'Please wait...'} />}
    </PageContainer>
  );
}

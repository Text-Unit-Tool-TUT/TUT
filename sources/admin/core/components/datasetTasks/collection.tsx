import axios from 'axios';
import { isString } from 'lodash';

import { ImportErrors, ImportReport } from '../../types';
import { IFrame } from '../IFrame';
import { SimpleDataTable } from '../SimpleDataTable';
import { DatasetTaskType, TaskStatusEnum } from './type';
import {
  castTaskCheckFormatAPIResponseForError,
  castTaskCheckFormatAPIResponseForFields,
} from './utils';

/**
 * List all available task we can perform on a dataset.
 * For each task we create a field status on the dataset table based on the id.
 * That's why id can be only [a-zA-Z]
 *
 * /!\ If you want to add a new task, please check graphql queries in this code, fields are manually defined
 * due to type generation with codegen.
 * Check also the type `DataSet` in `core/types/index`
 */
export const datasetTasks = [
  {
    id: 'taskCheckFormat',
    label: 'Check data format',
    description: (
      <p>
        Check the data format and generate the schema for extra fields.
        <br />
        This action <b>restarts keystone</b>.
      </p>
    ),
    isDisabled: () => false,
    action: async (dataset) => {
      const resp = await axios.get<ImportReport>(`/admin/api/rest/check/${dataset.id}`);
      return resp.data;
    },
    parseSuccessData: (_dataset, data) => {
      const fields = castTaskCheckFormatAPIResponseForFields(data);
      return <SimpleDataTable data={fields} />;
    },
    parseErrorData: (_dataset, data) => {
      if (isString(data)) return <p>{data}</p>;
      else {
        const fields = castTaskCheckFormatAPIResponseForFields(data);
        const errors = castTaskCheckFormatAPIResponseForError(data);
        console.log(errors);
        return (
          <>
            {errors && (
              <>
                <h4>Errors</h4>
                <SimpleDataTable data={errors} />
              </>
            )}
            <h4>Schema found</h4>
            <SimpleDataTable data={fields} />
          </>
        );
      }
    },
  } as DatasetTaskType<'taskCheckFormat', ImportReport>,
  {
    id: 'taskDataImport',
    label: 'Import',
    description: <p>Read the provided zip and import all its data.</p>,
    isDisabled: (dataset) => dataset.taskCheckFormat !== TaskStatusEnum.Success,
    action: async (dataset) => {
      const resp = await axios.get<{ errors: ImportErrors[]; summary: Record<string, number> }>(
        `/admin/api/rest/import/${dataset.id}`,
      );
      return resp.data;
    },
    parseSuccessData: (_dataset, d) => {
      const data = d as any;
      return (
        <div>
          <h4>Import summary</h4>
          <ul>
            {Object.keys(data?.summary).map((table) => (
              <li key={table}>
                <strong>{table} : </strong>
                {`${data.summary[table]}`} item(s)
              </li>
            ))}
          </ul>
          {data?.errors.length > 0 && (
            <>
              <h4>Warnings</h4>
              <SimpleDataTable data={data.errors} />
            </>
          )}
        </div>
      );
    },
  } as DatasetTaskType<
    'taskDataImport',
    { errors: ImportErrors[]; summary: Record<string, number> }
  >,
  {
    id: 'taskEmbeddings',
    label: 'Calculate Embeddings',
    isDisabled: (dataset) => dataset.taskDataImport !== TaskStatusEnum.Success,
    description: (
      <p>
        Compute text unit embedding on which this data is missing. This action consumes a lot of
        resources and takes times.
      </p>
    ),
    action: async (dataset) => {
      const resp = await axios.get(`/admin/api/rest/embeddings-generate/${dataset.id}`);
      return resp.data;
    },
    opts: { toast: { title: 'Background job', text: 'Python script has started', tone: 'help' } },
  } as DatasetTaskType<'taskEmbeddings', any>,
  {
    id: 'taskReductionClustering',
    label: 'Dimensions reductions & clustering',
    isDisabled: (dataset) => dataset.taskEmbeddings !== TaskStatusEnum.Success,
    description: (_dataset) => (
      <>
        <p>
          Make the dimension reduction of text units embeddings, and apply a clustering algorithm
        </p>
      </>
    ),
    opts: { toast: { title: 'Background job', text: 'Python script has started', tone: 'help' } },
    action: async (dataset) => {
      const resp = await axios.get(`/admin/api/rest/embeddings-reduce/${dataset.id}`);
      return resp.data;
    },
    parseSuccessData: (dataset, _d) => {
      return (
        <IFrame
          width="100%"
          height="500px"
          hideOnError={true}
          src={`/data/media/${dataset.id}/umap_plot.html`}
        />
      );
    },
  } as DatasetTaskType<'taskReductionClustering', any>,
  {
    id: 'taskIndexation',
    label: 'Elasticsearch indexation',
    isDisabled: (dataset) => dataset.taskDataImport !== TaskStatusEnum.Success,
    description: (
      <p>
        Index all the data in elasticsearch. It makes them available for the frontend application.
      </p>
    ),
    parseErrorData: (_dataset, data) => {
      if (isString(data)) return <p>{data}</p>;
      else {
        const errors = data;
        return (
          <>
            {errors && (
              <>
                <h4>Errors</h4>
                <SimpleDataTable data={errors} />
              </>
            )}
          </>
        );
      }
    },
    action: async (dataset) => {
      await axios.get(`/admin/api/rest/index-dataset/${dataset.id}`);
    },
  } as DatasetTaskType<'taskIndexation', void>,
  {
    id: 'taskExport',
    label: 'Export',
    description: <p>This action export the whole dataset, with all the computed field</p>,
    isDisabled: (dataset) => dataset.taskDataImport !== TaskStatusEnum.Success,
    action: async (dataset) => {
      const resp = await axios.get<{ link: string }>(`/admin/api/rest/export/${dataset.id}`);
      return resp.data;
    },
    parseSuccessData: (dataset, data: { file: string }) => {
      return (
        <p>
          Dataset export has been generated,{' '}
          <a href={data.file} download={`export-${dataset.slug}.zip`}>
            click here
          </a>{' '}
          to download it
        </p>
      );
    },
  } as DatasetTaskType<'taskExport', { link: string }>,
  {
    id: 'taskReset',
    label: 'Reset',
    description: (
      <p>
        This action delete all the data saved, and leave the dataset empty. <br />
        This action <b>can't be undone</b> and <b>restarts keystone</b>.
      </p>
    ),
    isDangerous: true,
    isDisabled: () => false,
    action: async (dataset) => {
      const resp = await axios.get<{ message: string }>(`/admin/api/rest/reset/${dataset.id}`);
      return resp.data;
    },
    opts: { hideSuccessNotice: true },
  } as DatasetTaskType<'taskReset', { message: string }>,
] as const;

export type TaskType = (typeof datasetTasks)[number]['id'];

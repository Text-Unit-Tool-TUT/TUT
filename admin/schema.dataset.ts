import { ListSchemaConfig, list } from "@keystone-6/core"
import { relationship, text } from "@keystone-6/core/fields"
import { values } from "lodash"
import { datasetAdmin } from "./auth"
import { dataSetFields } from "./datasetModel"


const dataSets: Record<string, DataSetSpecifications> = {
  willAndAgency: {
    slug: "willAndAgency",
    models: {
      TextUnit: {
        emotion: { type: 'text' }
      },
      Document: {
        projectStart: { type: 'date' },
        producers: { type: 'text', multiple: true },
        extra: { type: 'number' },
      }
    }
  },
  dataset_1: {
    slug: 'dataset_1',
    models: {
      TextUnit: {
        foo: { type: 'text' }
      },
      Document: {
        start: { type: 'date' },
        bar: { type: 'text', multiple: true },
        yeah: { type: 'number' },
      }
    }
  }
}



export const dataSetsSchemas = (): ListSchemaConfig => {
  const dataSetsSchemas: ListSchemaConfig = {}


  values(dataSets).forEach(dataset => {
    // TextUnit
    const ListName = (list: string) => `${dataset.slug}_${list}`;
    dataSetsSchemas[ListName('TextUnit')] = list({
      access: datasetAdmin(dataset.slug),
      ui: {
        isHidden: (props) => !datasetAdmin(dataset.slug)(props),
      },
      fields: {
        label: text(),
        content: text({ validation: { isRequired: true } }),
        //TODO: media
        document: relationship({
          ref: `${ListName('Document')}.textUnits`,
        }),
        indexInDocument: text(),
        // TODO: source
        // TODO: parentID

        tags: relationship({
          ref: `${ListName('Tag')}.textUnits`,
          many: true,
          ui: {
            displayMode: 'cards',
            cardFields: ['name'],
            inlineEdit: { fields: ['name'] },
            linkToItem: true,
            inlineConnect: true,
            inlineCreate: { fields: ['name'] },
          },
        }),
        ...dataSetFields(dataset.models.TextUnit)
      },
    });
    // Tag
    dataSetsSchemas[ListName('Tag')] = list({
      access: datasetAdmin(dataset.slug),

      ui: {
        isHidden: (props) => !datasetAdmin(dataset.slug)(props),
      },
      fields: {
        name: text(),
        textUnits: relationship({ ref: `${ListName('TextUnit')}.tags`, many: true }),
      },
    });
    dataSetsSchemas[ListName('Document')] = list({
      access: datasetAdmin(dataset.slug),

      ui: {
        isHidden: (props) => !datasetAdmin(dataset.slug)(props),
      },
      fields: {
        label: text(),
        textUnits: relationship({ ref: `${ListName('TextUnit')}.document`, many: true }),
        ...dataSetFields(dataset.models.Document),
      },
    });
  });
  return dataSetsSchemas
}
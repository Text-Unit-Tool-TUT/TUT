/* tslint:disable */
/* eslint-disable */
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { TsoaRoute, fetchMiddlewares, ExpressTemplateService } from '@tsoa/runtime';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { TextUnitsController } from './../controllers/textUnitsController';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { SourcesController } from './../controllers/sourcesController';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { DocumentsController } from './../controllers/documentsController';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { DatasetsController } from './../controllers/datasetsController';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { CollectionsController } from './../controllers/collectionsController';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { AuthController } from './../controllers/authController';
import type { Request as ExRequest, Response as ExResponse, RequestHandler, Router } from 'express';



// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

const models: TsoaRoute.Models = {
    "Pick_TextUnit.Exclude_keyofTextUnit.document-or-collection-or-source-or-medias-or-parent__": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{"id":{"dataType":"string","required":true},"label":{"dataType":"string"},"content":{"dataType":"string","required":true},"vector":{"dataType":"array","array":{"dataType":"double"}},"tags":{"dataType":"array","array":{"dataType":"string"},"required":true},"indexInDocument":{"dataType":"double"}},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Omit_TextUnit.document-or-collection-or-source-or-medias-or-parent_": {
        "dataType": "refAlias",
        "type": {"ref":"Pick_TextUnit.Exclude_keyofTextUnit.document-or-collection-or-source-or-medias-or-parent__","validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Document": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "label": {"dataType":"string","required":true},
            "collection_id": {"dataType":"string","required":true},
            "media_ids": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Record_Exclude_string.keyofDocument_.ProcessedDataTypes_": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WithExtraFields_Document_": {
        "dataType": "refAlias",
        "type": {"dataType":"intersection","subSchemas":[{"ref":"Document"},{"ref":"Record_Exclude_string.keyofDocument_.ProcessedDataTypes_"}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Collection": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "label": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Record_Exclude_string.keyofCollection_.ProcessedDataTypes_": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WithExtraFields_Collection_": {
        "dataType": "refAlias",
        "type": {"dataType":"intersection","subSchemas":[{"ref":"Collection"},{"ref":"Record_Exclude_string.keyofCollection_.ProcessedDataTypes_"}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Source": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "label": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Record_Exclude_string.keyofSource_.ProcessedDataTypes_": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WithExtraFields_Source_": {
        "dataType": "refAlias",
        "type": {"dataType":"intersection","subSchemas":[{"ref":"Source"},{"ref":"Record_Exclude_string.keyofSource_.ProcessedDataTypes_"}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Media": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "label": {"dataType":"string","required":true},
            "alt": {"dataType":"string"},
            "filepath": {"dataType":"string","required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Record_Exclude_string.keyofMedia_.ProcessedDataTypes_": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WithExtraFields_Media_": {
        "dataType": "refAlias",
        "type": {"dataType":"intersection","subSchemas":[{"ref":"Media"},{"ref":"Record_Exclude_string.keyofMedia_.ProcessedDataTypes_"}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "TextUnit": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "label": {"dataType":"string"},
            "content": {"dataType":"string","required":true},
            "vector": {"dataType":"array","array":{"dataType":"double"}},
            "document": {"dataType":"string","required":true},
            "source": {"dataType":"string","required":true},
            "parent": {"dataType":"string","required":true},
            "medias": {"dataType":"array","array":{"dataType":"string"},"required":true},
            "tags": {"dataType":"array","array":{"dataType":"string"},"required":true},
            "indexInDocument": {"dataType":"double"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Record_Exclude_string.keyofTextUnit_.ProcessedDataTypes_": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "WithExtraFields_TextUnit_": {
        "dataType": "refAlias",
        "type": {"dataType":"intersection","subSchemas":[{"ref":"TextUnit"},{"ref":"Record_Exclude_string.keyofTextUnit_.ProcessedDataTypes_"}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "TextUnitEs": {
        "dataType": "refAlias",
        "type": {"dataType":"intersection","subSchemas":[{"ref":"Omit_TextUnit.document-or-collection-or-source-or-medias-or-parent_"},{"dataType":"nestedObjectLiteral","nestedProperties":{"parent":{"ref":"WithExtraFields_TextUnit_"},"medias":{"dataType":"array","array":{"dataType":"refAlias","ref":"WithExtraFields_Media_"},"required":true},"source":{"ref":"WithExtraFields_Source_"},"collection":{"ref":"WithExtraFields_Collection_"},"document":{"ref":"WithExtraFields_Document_","required":true}}}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "NumberFilter": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{"max":{"dataType":"double"},"min":{"dataType":"double"},"type":{"dataType":"enum","enums":["number"],"required":true}},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "DateFilter": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{"max":{"dataType":"double"},"min":{"dataType":"double"},"type":{"dataType":"enum","enums":["date"],"required":true}},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "KeywordsFilter": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{"values":{"dataType":"array","array":{"dataType":"string"},"required":true},"type":{"dataType":"enum","enums":["keywords"],"required":true}},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ContentFilter": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{"query":{"dataType":"string","required":true},"type":{"dataType":"enum","enums":["content"],"required":true}},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BoundingBoxFilter": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{"bottomRight":{"dataType":"array","array":{"dataType":"double"},"required":true},"topLeft":{"dataType":"array","array":{"dataType":"double"},"required":true},"type":{"dataType":"enum","enums":["boundingBox"],"required":true}},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "BooleanFilter": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{"value":{"dataType":"boolean"},"type":{"dataType":"enum","enums":["boolean"],"required":true}},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Filter": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"ref":"NumberFilter"},{"ref":"DateFilter"},{"ref":"KeywordsFilter"},{"ref":"ContentFilter"},{"ref":"BoundingBoxFilter"},{"ref":"BooleanFilter"}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Record_string.Filter_": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{},"additionalProperties":{"ref":"Filter"},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "SourceEs": {
        "dataType": "refAlias",
        "type": {"dataType":"intersection","subSchemas":[{"ref":"Source"},{"dataType":"nestedObjectLiteral","nestedProperties":{"medias":{"dataType":"array","array":{"dataType":"refAlias","ref":"WithExtraFields_Media_"},"required":true}}}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Pick_Document.Exclude_keyofDocument.collection-or-medias__": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{"id":{"dataType":"string","required":true},"label":{"dataType":"string","required":true},"collection_id":{"dataType":"string","required":true},"media_ids":{"dataType":"string","required":true}},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Omit_Document.collection-or-medias_": {
        "dataType": "refAlias",
        "type": {"ref":"Pick_Document.Exclude_keyofDocument.collection-or-medias__","validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "DocumentEs": {
        "dataType": "refAlias",
        "type": {"dataType":"intersection","subSchemas":[{"ref":"Omit_Document.collection-or-medias_"},{"dataType":"nestedObjectLiteral","nestedProperties":{"medias":{"dataType":"array","array":{"dataType":"refAlias","ref":"WithExtraFields_Media_"},"required":true},"collection":{"ref":"WithExtraFields_Collection_"}}}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "FullDocument": {
        "dataType": "refObject",
        "properties": {
            "document": {"ref":"DocumentEs","required":true},
            "textUnits": {"dataType":"array","array":{"dataType":"refAlias","ref":"TextUnitEs"},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ExtraFieldTypes": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["content"]},{"dataType":"enum","enums":["text"]},{"dataType":"enum","enums":["integer"]},{"dataType":"enum","enums":["float"]},{"dataType":"enum","enums":["url"]},{"dataType":"enum","enums":["date"]},{"dataType":"enum","enums":["datetime"]},{"dataType":"enum","enums":["json"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "FieldType": {
        "dataType": "refObject",
        "properties": {
            "type": {"ref":"ExtraFieldTypes","required":true},
            "multiple": {"dataType":"boolean"},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Record_string.FieldType_": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{},"additionalProperties":{"ref":"FieldType"},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Record_ModelNameType.Record_string.FieldType__": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{"Media":{"ref":"Record_string.FieldType_","required":true},"Collection":{"ref":"Record_string.FieldType_","required":true},"Source":{"ref":"Record_string.FieldType_","required":true},"Document":{"ref":"Record_string.FieldType_","required":true},"TextUnit":{"ref":"Record_string.FieldType_","required":true}},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ExtraFieldSchema": {
        "dataType": "refAlias",
        "type": {"ref":"Record_ModelNameType.Record_string.FieldType__","validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Pick_DataSet.Exclude_keyofDataSet.taskLogs-or-originalData_filename-or-originalData_filesize-or-taskReset-or-taskCheckFormat-or-taskDataImport-or-taskEmbeddings-or-taskReductionClustering-or-taskIndexation__": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{"id":{"dataType":"string","required":true},"name":{"dataType":"string","required":true},"slug":{"dataType":"string","required":true},"isPublic":{"dataType":"boolean","required":true},"taskExport":{"dataType":"string","required":true},"extraFieldsSchema":{"ref":"ExtraFieldSchema","required":true},"embeddingsModel":{"dataType":"string","required":true},"embeddingsUmapNNeighboors":{"dataType":"double","required":true},"embeddingsUmapMinDist":{"dataType":"double","required":true},"embeddingsUmapMetric":{"dataType":"string","required":true},"hdbscanMinClusterSize":{"dataType":"double","required":true},"hdbscanMinSamples":{"dataType":"double","required":true},"hdbscanClusterSelectionEpsilon":{"dataType":"double","required":true},"hdbscanClusterSelectionMethod":{"dataType":"string","required":true},"textUnitLabel":{"dataType":"string","required":true},"textUnitLabelPlural":{"dataType":"string","required":true},"documentLabel":{"dataType":"string","required":true},"documentLabelPlural":{"dataType":"string","required":true},"sourceLabel":{"dataType":"string","required":true},"sourceLabelPlural":{"dataType":"string","required":true},"collectionLabel":{"dataType":"string","required":true},"collectionLabelPlural":{"dataType":"string","required":true},"ragFeature":{"dataType":"boolean"}},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "Omit_DataSet.taskLogs-or-originalData_filename-or-originalData_filesize-or-taskReset-or-taskCheckFormat-or-taskDataImport-or-taskEmbeddings-or-taskReductionClustering-or-taskIndexation_": {
        "dataType": "refAlias",
        "type": {"ref":"Pick_DataSet.Exclude_keyofDataSet.taskLogs-or-originalData_filename-or-originalData_filesize-or-taskReset-or-taskCheckFormat-or-taskDataImport-or-taskEmbeddings-or-taskReductionClustering-or-taskIndexation__","validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "DataSetEs": {
        "dataType": "refAlias",
        "type": {"ref":"Omit_DataSet.taskLogs-or-originalData_filename-or-originalData_filesize-or-taskReset-or-taskCheckFormat-or-taskDataImport-or-taskEmbeddings-or-taskReductionClustering-or-taskIndexation_","validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MessageContentTextDetail": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{"text":{"dataType":"string","required":true},"type":{"dataType":"enum","enums":["text"],"required":true}},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MessageContentImageDetail": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{"detail":{"dataType":"union","subSchemas":[{"dataType":"enum","enums":["high"]},{"dataType":"enum","enums":["low"]},{"dataType":"enum","enums":["auto"]}]},"image_url":{"dataType":"nestedObjectLiteral","nestedProperties":{"url":{"dataType":"string","required":true}},"required":true},"type":{"dataType":"enum","enums":["image_url"],"required":true}},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MessageContentAudioDetail": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{"mimeType":{"dataType":"string","required":true},"data":{"dataType":"string","required":true},"type":{"dataType":"enum","enums":["audio"],"required":true}},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MessageContentVideoDetail": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{"mimeType":{"dataType":"string","required":true},"data":{"dataType":"string","required":true},"type":{"dataType":"enum","enums":["video"],"required":true}},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MessageContentImageDataDetail": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{"mimeType":{"dataType":"string","required":true},"data":{"dataType":"string","required":true},"type":{"dataType":"enum","enums":["image"],"required":true}},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MessageContentFileDetail": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{"mimeType":{"dataType":"string","required":true},"data":{"dataType":"string","required":true},"type":{"dataType":"enum","enums":["file"],"required":true}},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MessageContentDetail": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"ref":"MessageContentTextDetail"},{"ref":"MessageContentImageDetail"},{"ref":"MessageContentAudioDetail"},{"ref":"MessageContentVideoDetail"},{"ref":"MessageContentImageDataDetail"},{"ref":"MessageContentFileDetail"}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MessageContent": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"string"},{"dataType":"array","array":{"dataType":"refAlias","ref":"MessageContentDetail"}}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "MessageType": {
        "dataType": "refAlias",
        "type": {"dataType":"union","subSchemas":[{"dataType":"enum","enums":["user"]},{"dataType":"enum","enums":["assistant"]},{"dataType":"enum","enums":["system"]},{"dataType":"enum","enums":["memory"]},{"dataType":"enum","enums":["developer"]}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "ChatMessage": {
        "dataType": "refAlias",
        "type": {"dataType":"nestedObjectLiteral","nestedProperties":{"options":{"dataType":"union","subSchemas":[{"dataType":"undefined"},{"dataType":"object"}]},"role":{"ref":"MessageType","required":true},"content":{"ref":"MessageContent","required":true}},"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "CollectionEs": {
        "dataType": "refAlias",
        "type": {"dataType":"intersection","subSchemas":[{"ref":"Collection"},{"dataType":"nestedObjectLiteral","nestedProperties":{"medias":{"dataType":"array","array":{"dataType":"refAlias","ref":"WithExtraFields_Media_"},"required":true}}}],"validators":{}},
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    "UserData": {
        "dataType": "refObject",
        "properties": {
            "id": {"dataType":"string","required":true},
            "name": {"dataType":"string","required":true},
            "email": {"dataType":"string","required":true},
            "role": {"dataType":"string","required":true},
            "datasets": {"dataType":"array","array":{"dataType":"nestedObjectLiteral","nestedProperties":{"slug":{"dataType":"string","required":true},"id":{"dataType":"string","required":true}}},"required":true},
        },
        "additionalProperties": false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
};
const templateService = new ExpressTemplateService(models, {"noImplicitAdditionalProperties":"throw-on-extras","bodyCoercion":true});

// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

export function RegisterRoutes(app: Router) {
    // ###########################################################################################################
    //  NOTE: If you do not see routes for all of your controllers in this file, then you might not have informed tsoa of where to look
    //      Please look into the "controllerPathGlobs" config option described in the readme: https://github.com/lukeautry/tsoa
    // ###########################################################################################################
        app.get('/api/datasets/:datasetSlug/textUnits/:textUnitId',
            ...(fetchMiddlewares<RequestHandler>(TextUnitsController)),
            ...(fetchMiddlewares<RequestHandler>(TextUnitsController.prototype.get)),

            async function TextUnitsController_get(request: ExRequest, response: ExResponse, next: any) {
            const args: Record<string, TsoaRoute.ParameterSchema> = {
                    request: {"in":"request","name":"request","required":true,"dataType":"object"},
                    datasetSlug: {"in":"path","name":"datasetSlug","required":true,"dataType":"string"},
                    textUnitId: {"in":"path","name":"textUnitId","required":true,"dataType":"string"},
            };

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args, request, response });

                const controller = new TextUnitsController();

              await templateService.apiHandler({
                methodName: 'get',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        app.post('/api/datasets/:datasetSlug/textUnits/:textUnitId/tags',
            ...(fetchMiddlewares<RequestHandler>(TextUnitsController)),
            ...(fetchMiddlewares<RequestHandler>(TextUnitsController.prototype.updateTags)),

            async function TextUnitsController_updateTags(request: ExRequest, response: ExResponse, next: any) {
            const args: Record<string, TsoaRoute.ParameterSchema> = {
                    request: {"in":"request","name":"request","required":true,"dataType":"object"},
                    datasetSlug: {"in":"path","name":"datasetSlug","required":true,"dataType":"string"},
                    textUnitId: {"in":"path","name":"textUnitId","required":true,"dataType":"string"},
                    body: {"in":"body","name":"body","required":true,"dataType":"nestedObjectLiteral","nestedProperties":{"tags":{"dataType":"array","array":{"dataType":"string"},"required":true}}},
            };

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args, request, response });

                const controller = new TextUnitsController();

              await templateService.apiHandler({
                methodName: 'updateTags',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        app.post('/api/datasets/:datasetSlug/textUnits_search',
            ...(fetchMiddlewares<RequestHandler>(TextUnitsController)),
            ...(fetchMiddlewares<RequestHandler>(TextUnitsController.prototype.searchTextUnits)),

            async function TextUnitsController_searchTextUnits(request: ExRequest, response: ExResponse, next: any) {
            const args: Record<string, TsoaRoute.ParameterSchema> = {
                    request: {"in":"request","name":"request","required":true,"dataType":"object"},
                    datasetSlug: {"in":"path","name":"datasetSlug","required":true,"dataType":"string"},
                    body: {"in":"body","name":"body","required":true,"dataType":"nestedObjectLiteral","nestedProperties":{"scrollTimeout":{"dataType":"string"},"onlyIDs":{"dataType":"boolean"},"filters":{"ref":"Record_string.Filter_"},"size":{"dataType":"double"},"from":{"dataType":"double"},"query":{"dataType":"string","required":true}}},
            };

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args, request, response });

                const controller = new TextUnitsController();

              await templateService.apiHandler({
                methodName: 'searchTextUnits',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        app.post('/api/datasets/:datasetSlug/textUnits_scroll',
            ...(fetchMiddlewares<RequestHandler>(TextUnitsController)),
            ...(fetchMiddlewares<RequestHandler>(TextUnitsController.prototype.scrollTextUnits)),

            async function TextUnitsController_scrollTextUnits(request: ExRequest, response: ExResponse, next: any) {
            const args: Record<string, TsoaRoute.ParameterSchema> = {
                    request: {"in":"request","name":"request","required":true,"dataType":"object"},
                    datasetSlug: {"in":"path","name":"datasetSlug","required":true,"dataType":"string"},
                    params: {"in":"body","name":"params","required":true,"dataType":"nestedObjectLiteral","nestedProperties":{"scrollTimeout":{"dataType":"string"},"onlyIDs":{"dataType":"boolean"},"scrollId":{"dataType":"string","required":true}}},
            };

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args, request, response });

                const controller = new TextUnitsController();

              await templateService.apiHandler({
                methodName: 'scrollTextUnits',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        app.post('/api/datasets/:datasetSlug/textUnits_autocomplete',
            ...(fetchMiddlewares<RequestHandler>(TextUnitsController)),
            ...(fetchMiddlewares<RequestHandler>(TextUnitsController.prototype.autocomplete)),

            async function TextUnitsController_autocomplete(request: ExRequest, response: ExResponse, next: any) {
            const args: Record<string, TsoaRoute.ParameterSchema> = {
                    request: {"in":"request","name":"request","required":true,"dataType":"object"},
                    datasetSlug: {"in":"path","name":"datasetSlug","required":true,"dataType":"string"},
                    body: {"in":"body","name":"body","required":true,"dataType":"nestedObjectLiteral","nestedProperties":{"includes":{"dataType":"string"},"filters":{"ref":"Record_string.Filter_"},"size":{"dataType":"double"},"query":{"dataType":"string"},"field":{"dataType":"string","required":true}}},
            };

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args, request, response });

                const controller = new TextUnitsController();

              await templateService.apiHandler({
                methodName: 'autocomplete',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        app.get('/api/datasets/:datasetSlug/textUnits_search_tags',
            ...(fetchMiddlewares<RequestHandler>(TextUnitsController)),
            ...(fetchMiddlewares<RequestHandler>(TextUnitsController.prototype.searchTags)),

            async function TextUnitsController_searchTags(request: ExRequest, response: ExResponse, next: any) {
            const args: Record<string, TsoaRoute.ParameterSchema> = {
                    request: {"in":"request","name":"request","required":true,"dataType":"object"},
                    datasetSlug: {"in":"path","name":"datasetSlug","required":true,"dataType":"string"},
                    search: {"in":"query","name":"search","dataType":"string"},
            };

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args, request, response });

                const controller = new TextUnitsController();

              await templateService.apiHandler({
                methodName: 'searchTags',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        app.get('/api/datasets/:datasetSlug/textUnits_similar',
            ...(fetchMiddlewares<RequestHandler>(TextUnitsController)),
            ...(fetchMiddlewares<RequestHandler>(TextUnitsController.prototype.similarTextUnits)),

            async function TextUnitsController_similarTextUnits(request: ExRequest, response: ExResponse, next: any) {
            const args: Record<string, TsoaRoute.ParameterSchema> = {
                    request: {"in":"request","name":"request","required":true,"dataType":"object"},
                    datasetSlug: {"in":"path","name":"datasetSlug","required":true,"dataType":"string"},
                    textUnitId: {"in":"query","name":"textUnitId","required":true,"dataType":"string"},
                    limit: {"in":"query","name":"limit","dataType":"double"},
            };

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args, request, response });

                const controller = new TextUnitsController();

              await templateService.apiHandler({
                methodName: 'similarTextUnits',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        app.get('/api/datasets/:datasetSlug/textUnits_positions',
            ...(fetchMiddlewares<RequestHandler>(TextUnitsController)),
            ...(fetchMiddlewares<RequestHandler>(TextUnitsController.prototype.textUnitsPositions)),

            async function TextUnitsController_textUnitsPositions(request: ExRequest, response: ExResponse, next: any) {
            const args: Record<string, TsoaRoute.ParameterSchema> = {
                    request: {"in":"request","name":"request","required":true,"dataType":"object"},
                    datasetSlug: {"in":"path","name":"datasetSlug","required":true,"dataType":"string"},
            };

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args, request, response });

                const controller = new TextUnitsController();

              await templateService.apiHandler({
                methodName: 'textUnitsPositions',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        app.get('/api/datasets/:datasetSlug/sources/:sourceId',
            ...(fetchMiddlewares<RequestHandler>(SourcesController)),
            ...(fetchMiddlewares<RequestHandler>(SourcesController.prototype.getSource)),

            async function SourcesController_getSource(request: ExRequest, response: ExResponse, next: any) {
            const args: Record<string, TsoaRoute.ParameterSchema> = {
                    request: {"in":"request","name":"request","required":true,"dataType":"object"},
                    datasetSlug: {"in":"path","name":"datasetSlug","required":true,"dataType":"string"},
                    sourceId: {"in":"path","name":"sourceId","required":true,"dataType":"string"},
                    from: {"in":"query","name":"from","dataType":"double"},
                    size: {"in":"query","name":"size","dataType":"double"},
            };

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args, request, response });

                const controller = new SourcesController();

              await templateService.apiHandler({
                methodName: 'getSource',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        app.get('/api/datasets/:datasetSlug/documents/:documentId',
            ...(fetchMiddlewares<RequestHandler>(DocumentsController)),
            ...(fetchMiddlewares<RequestHandler>(DocumentsController.prototype.getDocument)),

            async function DocumentsController_getDocument(request: ExRequest, response: ExResponse, next: any) {
            const args: Record<string, TsoaRoute.ParameterSchema> = {
                    request: {"in":"request","name":"request","required":true,"dataType":"object"},
                    datasetSlug: {"in":"path","name":"datasetSlug","required":true,"dataType":"string"},
                    documentId: {"in":"path","name":"documentId","required":true,"dataType":"string"},
            };

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args, request, response });

                const controller = new DocumentsController();

              await templateService.apiHandler({
                methodName: 'getDocument',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        app.get('/api/datasets',
            ...(fetchMiddlewares<RequestHandler>(DatasetsController)),
            ...(fetchMiddlewares<RequestHandler>(DatasetsController.prototype.listDatasets)),

            async function DatasetsController_listDatasets(request: ExRequest, response: ExResponse, next: any) {
            const args: Record<string, TsoaRoute.ParameterSchema> = {
                    request: {"in":"request","name":"request","required":true,"dataType":"object"},
            };

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args, request, response });

                const controller = new DatasetsController();

              await templateService.apiHandler({
                methodName: 'listDatasets',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        app.get('/api/datasets/:datasetSlug',
            ...(fetchMiddlewares<RequestHandler>(DatasetsController)),
            ...(fetchMiddlewares<RequestHandler>(DatasetsController.prototype.getDataset)),

            async function DatasetsController_getDataset(request: ExRequest, response: ExResponse, next: any) {
            const args: Record<string, TsoaRoute.ParameterSchema> = {
                    request: {"in":"request","name":"request","required":true,"dataType":"object"},
                    datasetSlug: {"in":"path","name":"datasetSlug","required":true,"dataType":"string"},
            };

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args, request, response });

                const controller = new DatasetsController();

              await templateService.apiHandler({
                methodName: 'getDataset',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        app.post('/api/datasets/:datasetSlug/chatbot',
            ...(fetchMiddlewares<RequestHandler>(DatasetsController)),
            ...(fetchMiddlewares<RequestHandler>(DatasetsController.prototype.chatbot)),

            async function DatasetsController_chatbot(request: ExRequest, response: ExResponse, next: any) {
            const args: Record<string, TsoaRoute.ParameterSchema> = {
                    request: {"in":"request","name":"request","required":true,"dataType":"object"},
                    datasetSlug: {"in":"path","name":"datasetSlug","required":true,"dataType":"string"},
                    body: {"in":"body","name":"body","required":true,"dataType":"nestedObjectLiteral","nestedProperties":{"textUnitIds":{"dataType":"array","array":{"dataType":"string"}},"history":{"dataType":"array","array":{"dataType":"refAlias","ref":"ChatMessage"}},"query":{"dataType":"string","required":true}}},
            };

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args, request, response });

                const controller = new DatasetsController();

              await templateService.apiHandler({
                methodName: 'chatbot',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        app.get('/api/datasets/:datasetSlug/collections/:collectionId',
            ...(fetchMiddlewares<RequestHandler>(CollectionsController)),
            ...(fetchMiddlewares<RequestHandler>(CollectionsController.prototype.getCollection)),

            async function CollectionsController_getCollection(request: ExRequest, response: ExResponse, next: any) {
            const args: Record<string, TsoaRoute.ParameterSchema> = {
                    request: {"in":"request","name":"request","required":true,"dataType":"object"},
                    datasetSlug: {"in":"path","name":"datasetSlug","required":true,"dataType":"string"},
                    collectionId: {"in":"path","name":"collectionId","required":true,"dataType":"string"},
                    from: {"in":"query","name":"from","dataType":"double"},
                    size: {"in":"query","name":"size","dataType":"double"},
            };

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args, request, response });

                const controller = new CollectionsController();

              await templateService.apiHandler({
                methodName: 'getCollection',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        app.post('/api/auth/login',
            ...(fetchMiddlewares<RequestHandler>(AuthController)),
            ...(fetchMiddlewares<RequestHandler>(AuthController.prototype.login)),

            async function AuthController_login(request: ExRequest, response: ExResponse, next: any) {
            const args: Record<string, TsoaRoute.ParameterSchema> = {
                    body: {"in":"body","name":"body","required":true,"dataType":"nestedObjectLiteral","nestedProperties":{"password":{"dataType":"string","required":true},"login":{"dataType":"string","required":true}}},
            };

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args, request, response });

                const controller = new AuthController();

              await templateService.apiHandler({
                methodName: 'login',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        app.post('/api/auth/logout',
            ...(fetchMiddlewares<RequestHandler>(AuthController)),
            ...(fetchMiddlewares<RequestHandler>(AuthController.prototype.logout)),

            async function AuthController_logout(request: ExRequest, response: ExResponse, next: any) {
            const args: Record<string, TsoaRoute.ParameterSchema> = {
            };

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args, request, response });

                const controller = new AuthController();

              await templateService.apiHandler({
                methodName: 'logout',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
        app.get('/api/auth/whoami',
            ...(fetchMiddlewares<RequestHandler>(AuthController)),
            ...(fetchMiddlewares<RequestHandler>(AuthController.prototype.whoami)),

            async function AuthController_whoami(request: ExRequest, response: ExResponse, next: any) {
            const args: Record<string, TsoaRoute.ParameterSchema> = {
                    request: {"in":"request","name":"request","required":true,"dataType":"object"},
            };

            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({ args, request, response });

                const controller = new AuthController();

              await templateService.apiHandler({
                methodName: 'whoami',
                controller,
                response,
                next,
                validatedArgs,
                successStatus: undefined,
              });
            } catch (err) {
                return next(err);
            }
        });
        // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa


    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
}

// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

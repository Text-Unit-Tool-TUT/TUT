"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// keystone.ts
var keystone_exports = {};
__export(keystone_exports, {
  default: () => keystone_default
});
module.exports = __toCommonJS(keystone_exports);
var import_core3 = require("@keystone-6/core");

// schema.ts
var import_core2 = require("@keystone-6/core");
var import_fields3 = require("@keystone-6/core/fields");

// auth.ts
var import_auth = require("@keystone-6/auth");
var import_crypto = require("crypto");
var import_session = require("@keystone-6/core/session");
var sessionSecret = process.env.SESSION_SECRET;
if (!sessionSecret && process.env.NODE_ENV !== "production") {
  sessionSecret = (0, import_crypto.randomBytes)(32).toString("hex");
}
var { withAuth } = (0, import_auth.createAuth)({
  listKey: "User",
  identityField: "name",
  // this is a GraphQL query fragment for fetching what data will be attached to a context.session
  //   this can be helpful for when you are writing your access control functions
  //   you can find out more at https://keystonejs.com/docs/guides/auth-and-access-control
  sessionData: "id name role datasets{slug id} createdAt",
  secretField: "password",
  // WARNING: remove initFirstItem functionality in production
  //   see https://keystonejs.com/docs/config/auth#init-first-item for more
  initFirstItem: {
    // if there are no items in the database, by configuring this field
    //   you are asking the Keystone AdminUI to create a new user
    //   providing inputs for these fields
    fields: ["name", "email", "role", "password"]
    // it uses context.sudo() to do this, which bypasses any access control you might have
    //   you shouldn't use this in production
  }
});
var sessionMaxAge = 60 * 60 * 24 * 30;
var session = (0, import_session.statelessSessions)({
  maxAge: sessionMaxAge,
  secret: sessionSecret
});
function datasetAdmin(dataSetSlug) {
  return ({ session: session2 }) => {
    return session2 !== void 0 && session2.data.role === "datasetAdmin" && session2.data.datasets.find((d) => d.slug === dataSetSlug) !== void 0;
  };
}
function serverAdminOnly({ session: session2 }) {
  return !!session2 && session2.data.role === "serverAdmin";
}
function anyAdminOnly({ session: session2 }) {
  return !!session2 && ["serverAdmin", "datasetAdmin"].includes(session2.data.role);
}

// schema.dataset.ts
var import_lodash2 = require("lodash");
var import_node_fs = __toESM(require("node:fs"));
var import_core = require("@keystone-6/core");
var import_fields2 = require("@keystone-6/core/fields");

// datasetModel/index.ts
var import_fields = require("@keystone-6/core/fields");
var import_lodash = require("lodash");
var dataSetFields = (specifications) => {
  const extraModel = (0, import_lodash.mapValues)(specifications, (fieldType) => {
    switch (fieldType.type) {
      case "text":
        return (0, import_fields.text)({ db: { isNullable: true } });
      case "number":
        return (0, import_fields.integer)();
      case "date":
        return (0, import_fields.calendarDay)();
      default:
        return (0, import_fields.text)({ db: { isNullable: true } });
    }
  });
  return extraModel;
};

// schema.dataset.ts
var loadExtraFieldsSpec = () => {
  let dataSets = {};
  try {
    import_node_fs.default.statSync("./datasetModel/extraFields.json");
    dataSets = JSON.parse(import_node_fs.default.readFileSync("./datasetModel/extraFields.json", "utf-8"));
  } catch {
    return {};
  }
  return dataSets;
};
var dataSetsSchemas = () => {
  const dataSetsSchemas2 = {};
  const dataSets = loadExtraFieldsSpec();
  if ((0, import_lodash2.keys)(dataSets).length === 0)
    return dataSetsSchemas2;
  (0, import_lodash2.values)(dataSets).forEach((dataset) => {
    const ListName = (list3) => `${dataset.slug}_${list3}`;
    dataSetsSchemas2[ListName("TextUnit")] = (0, import_core.list)({
      access: datasetAdmin(dataset.slug),
      ui: {
        isHidden: (props) => !datasetAdmin(dataset.slug)(props)
      },
      fields: {
        label: (0, import_fields2.text)(),
        content: (0, import_fields2.text)({ validation: { isRequired: true } }),
        //TODO: media
        document: (0, import_fields2.relationship)({
          ref: `${ListName("Document")}.textUnits`
        }),
        indexInDocument: (0, import_fields2.text)(),
        // TODO: source
        // TODO: parentID
        tags: (0, import_fields2.relationship)({
          ref: `${ListName("Tag")}.textUnits`,
          many: true,
          ui: {
            displayMode: "cards",
            cardFields: ["name"],
            inlineEdit: { fields: ["name"] },
            linkToItem: true,
            inlineConnect: true,
            inlineCreate: { fields: ["name"] }
          }
        }),
        ...dataSetFields(dataset.models.TextUnit)
      }
    });
    dataSetsSchemas2[ListName("Tag")] = (0, import_core.list)({
      access: datasetAdmin(dataset.slug),
      ui: {
        isHidden: (props) => !datasetAdmin(dataset.slug)(props)
      },
      fields: {
        name: (0, import_fields2.text)(),
        textUnits: (0, import_fields2.relationship)({ ref: `${ListName("TextUnit")}.tags`, many: true })
      }
    });
    dataSetsSchemas2[ListName("Document")] = (0, import_core.list)({
      access: datasetAdmin(dataset.slug),
      ui: {
        isHidden: (props) => !datasetAdmin(dataset.slug)(props)
      },
      fields: {
        label: (0, import_fields2.text)(),
        textUnits: (0, import_fields2.relationship)({ ref: `${ListName("TextUnit")}.document`, many: true }),
        ...dataSetFields(dataset.models.Document)
      }
    });
  });
  return dataSetsSchemas2;
};

// schema.ts
var lists = {
  User: (0, import_core2.list)({
    access: anyAdminOnly,
    fields: {
      name: (0, import_fields3.text)({ validation: { isRequired: true }, isIndexed: "unique" }),
      email: (0, import_fields3.text)({
        validation: { isRequired: true },
        isIndexed: "unique"
      }),
      password: (0, import_fields3.password)({ validation: { isRequired: true } }),
      role: (0, import_fields3.select)({
        validation: { isRequired: true },
        options: [
          { value: "serverAdmin", label: "server admin" },
          { value: "datasetAdmin", label: "dataset admin" },
          { value: "editor", label: "dataset editor" }
        ],
        access: {
          update: serverAdminOnly
        }
      }),
      datasets: (0, import_fields3.relationship)({
        ref: "DataSet.users",
        many: true,
        access: {
          update: serverAdminOnly
        }
      }),
      createdAt: (0, import_fields3.timestamp)({
        defaultValue: { kind: "now" }
      })
    }
  }),
  DataSet: (0, import_core2.list)({
    access: {
      operation: {
        create: serverAdminOnly,
        query: anyAdminOnly,
        delete: serverAdminOnly,
        update: anyAdminOnly
      },
      filter: {
        query: (props) => {
          return serverAdminOnly(props) ? true : { slug: { in: props.session.data.datasets.map((d) => d.slug) } };
        },
        update: (props) => {
          return serverAdminOnly(props) ? true : { slug: { in: props.session.data.datasets.map((d) => d.slug) } };
        }
      }
    },
    fields: {
      name: (0, import_fields3.text)({ validation: { isRequired: true }, isIndexed: "unique" }),
      slug: (0, import_fields3.text)({ validation: { isRequired: true }, isIndexed: "unique" }),
      //TODO: add hook to generate slug
      originalData: (0, import_fields3.file)({ storage: "originalData" }),
      status: (0, import_fields3.select)(
        {
          access: {
            create: () => false,
            update: () => false,
            read: anyAdminOnly
          },
          type: "enum",
          options: [
            { label: "Empty", value: "empty" },
            { label: "Data insert to be done", value: "insert_todo" },
            { label: "Ready", value: "ready" }
          ],
          defaultValue: "empty"
        }
      ),
      users: (0, import_fields3.relationship)({ ref: "User.datasets", many: true })
    }
  }),
  ...dataSetsSchemas()
};

// rest/import.ts
var import_apollo = require("@keystone-6/core/admin-ui/apollo");
var import_promises = __toESM(require("node:fs/promises"));
var import_xlsx2 = __toESM(require("xlsx"));
var import_lodash4 = require("lodash");

// datasetModel/readOriginalFile.ts
var import_lodash3 = require("lodash");
var import_node_path = __toESM(require("node:path"));
var import_xlsx = __toESM(require("xlsx"));

// datasetModel/specs.ts
var MODEL_NAMES = ["TextUnit", "Document"];
var MODEL_NAMES_STR = MODEL_NAMES;
var MANDATORY_MODEL_FIELDS = {
  TextUnit: ["id", "label", "content", "source_id", "document_id", "tags", "media_ids", "indexInDocument", "parentID"],
  Document: ["id", "collection_id", "label", "media_ids"]
};
var EXTRA_FIELD_TYPES = ["text", "number", "date"];
var EXTRA_FIELD_TYPES_STR = EXTRA_FIELD_TYPES;

// datasetModel/readOriginalFile.ts
var readOriginalFile = (dataFileName) => {
  if (keystone_default.storage?.originalData && keystone_default.storage?.originalData.kind === "local") {
    const dataFilePath = import_node_path.default.join(keystone_default.storage.originalData.storagePath, dataFileName);
    const ext = (0, import_lodash3.last)(dataFileName.split("."));
    switch (ext) {
      case "zip":
        return null;
      case "xlsx":
      case "ods":
        return import_xlsx.default.readFile(dataFilePath, { sheets: MODEL_NAMES_STR });
    }
  }
};

// rest/import.ts
async function importOriginalData(req, res) {
  try {
    const { context } = req;
    const { dataSetId } = req.params;
    if (serverAdminOnly(context.session) || context.session.data.role === "datasetAdmin" && context.session.data.datasets.find((d) => d.id === dataSetId)) {
      const data = await context.graphql.run({
        query: import_apollo.gql`query DataSetToImport($where: DataSetWhereUniqueInput!) {
      dataSet(where: $where) {
        originalData {
          filename
          url
        }
        name
        slug
        id
      }
    }`,
        variables: { where: { id: dataSetId } }
      });
      if (data && data.dataSet) {
        const report = { errors: [], extraFields: (0, import_lodash4.mapValues)(MANDATORY_MODEL_FIELDS, () => ({})) };
        const { dataSet } = data;
        if (dataSet.originalData) {
          const dataFileName = dataSet.originalData.filename;
          const data2 = readOriginalFile(dataFileName);
          if (data2) {
            MODEL_NAMES.forEach((model_name) => {
              console.debug(model_name);
              if (!data2.SheetNames.includes(model_name)) {
                report.errors.push({ dataFileName, model: model_name, message: `${model_name} is missing as a sheet in ${dataFileName}` });
                return;
              } else {
                const sheet = data2.Sheets[model_name];
                const rows = import_xlsx2.default.utils.sheet_to_json(sheet, { header: 1 });
                const headers = rows[0];
                const missingMandatoryFields = MANDATORY_MODEL_FIELDS[model_name].filter((f) => !headers.includes(f));
                const extraFields = headers.filter((f) => !MANDATORY_MODEL_FIELDS[model_name].includes(f));
                if (missingMandatoryFields.length > 0) {
                  report.errors.push({ dataFileName, model: model_name, fields: missingMandatoryFields, message: `${missingMandatoryFields.join(", ")} mandatory fields are missing` });
                  return;
                }
                extraFields.forEach((ef) => {
                  const r = ef.match(/^(.*?):(.*?)(\[\])?$/);
                  if (r) {
                    const [_, fieldname, fieldType, fieldIsMultiple] = r;
                    if (EXTRA_FIELD_TYPES_STR.includes(fieldType)) {
                      report.extraFields[model_name][fieldname] = { type: fieldType, multiple: fieldIsMultiple === "[]" || void 0 };
                    } else
                      report.errors.push({ dataFileName, model: model_name, fields: [ef], message: `Column name "${ef}" does not respect mandatory syntax 'field:type' or 'field:type[]' type must be one of ${EXTRA_FIELD_TYPES_STR}` });
                  }
                });
              }
            });
          } else {
            res.status(500).send("unsupported original data file type");
          }
          if (report.errors.length == 0) {
            const extraFieldFilename = "./datasetModel/extraFields.json";
            let existingExtraFields = {};
            try {
              await import_promises.default.stat(extraFieldFilename);
              existingExtraFields = JSON.parse(await import_promises.default.readFile(extraFieldFilename, "utf-8"));
            } catch {
            }
            if (dataSet.slug && dataSet.slug in existingExtraFields) {
              const oldSchema = existingExtraFields[dataSet.slug];
              await Promise.all((0, import_lodash4.keys)(oldSchema.models).map((model) => {
                return Promise.all((0, import_lodash4.keys)(oldSchema.models[model]).filter((k) => !(k in report.extraFields)).map(async (fieldToRemove) => {
                  const listName = `${dataSet.slug}_${model}`;
                  await context.prisma[listName].updateMany({ data: { [fieldToRemove]: void 0 } });
                }));
              }));
            }
            const newModel = { slug: dataSet.slug || "impossible", models: report.extraFields };
            await import_promises.default.writeFile(extraFieldFilename, JSON.stringify({ ...existingExtraFields, [dataSet.slug || dataSetId]: newModel }, null, 2));
            await context.prisma.dataSet.update({ where: { id: dataSet.id }, data: { status: "insert_todo" } });
          }
          res.json(report).end();
          if (report.errors.length === 0) {
            console.log("DataSet ready for insert, restart keystone");
            console.log("killing myself");
            process.exit();
          }
        } else {
          res.status(400).send("This DataSet can't be imported as there are no original data file associated");
        }
      } else
        res.status(404).end();
    } else {
      res.status(401).send("This route requires admin rights on targeted dataSet").end();
    }
  } catch (error) {
    console.error(error);
    res.status(500).send(error).end();
  }
}

// keystone.ts
var keystone_default = withAuth(
  (0, import_core3.config)({
    db: {
      // we're using sqlite for the fastest startup experience
      //   for more information on what database might be appropriate for you
      //   see https://keystonejs.com/docs/guides/choosing-a-database#title
      provider: "sqlite",
      url: "file:./keystone.db",
      onConnect: async (context) => {
        const dataSetToInsert = await context.prisma.dataSet.findMany({ where: { status: "insert_todo", originalData_filename: { not: null } } });
        dataSetToInsert.forEach((dataSet) => {
          console.log(`inserting ${dataSet.originalData_filename} in ${dataSet.slug}`);
        });
      }
    },
    lists,
    session,
    storage: {
      originalData: {
        kind: "local",
        type: "file",
        storagePath: "./data/originalData",
        generateUrl: (path2) => `http://localhost:3000/originalData${path2}`,
        serverRoute: {
          path: "/originalData"
        }
      }
      //TODO: storage for media files
    },
    server: {
      extendExpressApp: (app, commonContext) => {
        app.use("/rest", async (req, res, next) => {
          req.context = await commonContext.withRequest(req, res);
          next();
        });
        app.get("/rest/import/:dataSetId", importOriginalData);
      }
    }
  })
);
//# sourceMappingURL=config.js.map

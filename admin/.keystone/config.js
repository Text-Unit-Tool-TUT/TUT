"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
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
  sessionData: "id name role datasets{slug} createdAt",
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
var import_core = require("@keystone-6/core");
var import_fields2 = require("@keystone-6/core/fields");
var import_lodash2 = require("lodash");

// datasetModel/index.ts
var import_fields = require("@keystone-6/core/fields");
var import_lodash = require("lodash");
var dataSetFields = (specifications) => {
  const extraModel = (0, import_lodash.mapValues)(specifications, (fieldType) => {
    switch (fieldType.type) {
      case "text":
        return (0, import_fields.text)();
      case "number":
        return (0, import_fields.integer)();
      case "date":
        return (0, import_fields.calendarDay)();
      default:
        return (0, import_fields.text)();
    }
  });
  return extraModel;
};

// schema.dataset.ts
var dataSets = {
  willAndAgency: {
    slug: "willAndAgency",
    models: {
      TextUnit: {
        emotion: { type: "text" }
      },
      Document: {
        projectStart: { type: "date" },
        producers: { type: "text", multiple: true },
        extra: { type: "number" }
      }
    }
  },
  dataset_1: {
    slug: "dataset_1",
    models: {
      TextUnit: {
        foo: { type: "text" }
      },
      Document: {
        start: { type: "date" },
        bar: { type: "text", multiple: true },
        yeah: { type: "number" }
      }
    }
  }
};
var dataSetsSchemas = () => {
  const dataSetsSchemas2 = {};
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
      users: (0, import_fields3.relationship)({ ref: "User.datasets", many: true })
    }
  }),
  ...dataSetsSchemas()
};

// keystone.ts
var keystone_default = withAuth(
  (0, import_core3.config)({
    db: {
      // we're using sqlite for the fastest startup experience
      //   for more information on what database might be appropriate for you
      //   see https://keystonejs.com/docs/guides/choosing-a-database#title
      provider: "sqlite",
      url: "file:./keystone.db"
    },
    lists,
    session,
    storage: {
      originalData: {
        kind: "local",
        type: "file",
        storagePath: "./data/originalData",
        generateUrl: (path) => `http://localhost:3000/originalData${path}`,
        serverRoute: {
          path: "/originalData"
        }
      }
      //TODO: storage for media files
    }
  })
);
//# sourceMappingURL=config.js.map

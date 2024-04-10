# Data admin

The data admin tool is used to manage the relational database of the stack.
It holds the datasets data + auth (users and roles).

## Principles

At initialization, the database will only contain a user and dataset table.
A server admin can create user, datasets and assign dataset access.

All data will be store in the same database. User and Dataset table are generic but the datasets specific data will be stored in 5 tables prefixed by their dataset slug.

We will need to write a custom Admin page to handle CSV import.

This page+API will handle:

- generate extra dataset schema from CSV header
- update the dataset list as json file on server filesystem (mock-up as a TS variable in [./schema.dataset.ts](./schema.dataset.ts#L8))
- trigger a database synchronization: in dev mode a restart will do, in prod we will have to investigate if we can do better than stop, prisma sync, build, start

## Auth

Users can be granted with a role:

- Server Admin: can manage dataset
- Dataset Admin: can manage dataset(s)
- Dataset Editor: could have restricted write access to some part of the dataset (tags)

To restrict Dataset users to their dataset scopes, users has a datasets fields which can contain one or more reference to datasets.
A server admin can grant/revoke access any user to any dataset.
Datasets admin can grant/revoke access to their dataset to any user.

## How to dev?

```bash
npm i
npm run dev
```

## prod?

Not ready.

```bash
npm i
npm run build
npm run start
```

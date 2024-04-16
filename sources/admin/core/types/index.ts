export * from './gql';
export * from './gql/graphql';

export interface DataSet {
  id: string;
  name: string;
  slug: string;
}

export interface Collection {
  id: string;
  label: string;
}
export interface Document {
  id: string;
  label: string;
  collection_id: string;
  media_ids: string;
}

export interface TextUnit {
  id: string;
  label: string;
}

export interface Source {
  id: string;
  label: string;
}

export interface Media {
  id: string;
  label: string;
}

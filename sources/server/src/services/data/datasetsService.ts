import { errors } from '@elastic/elasticsearch';
import Boom from '@hapi/boom';

import { DataSetEs } from '../../types';
import { client } from '../elastic';
import { UserData, user } from '../user';

const USER_ROLES = ['serverAdmin', 'datasetAdmin', 'editor', 'reader'];
export class DatasetsService {
  elastic = client;
  user = user;

  async getAndcheckDatasetAclBySlug(
    datasetSlug: string,
    token?: string,
    role?: string,
  ): Promise<DataSetEs> {
    const dataset = await this.getBySlug(datasetSlug);
    if (!dataset) throw Boom.notFound(`Dataset ${datasetSlug} not found`);

    return this.checkAcl(dataset, token, role);
  }

  async getAndcheckDatasetAclById(
    datasetId: string,
    token?: string,
    role?: string,
  ): Promise<DataSetEs> {
    const dataset = await this.getById(datasetId);
    if (!dataset) throw Boom.notFound(`Dataset ${datasetId} not found`);

    return this.checkAcl(dataset, token, role);
  }

  async getBySlug(datasetSlug: string): Promise<DataSetEs | null> {
    try {
      const res = await this.elastic.search<DataSetEs>({
        index: 'tut_datasets',
        size: 1,
        query: {
          match: {
            slug: datasetSlug,
          },
        },
      });

      if (!res.hits.hits.length) return null;
      const dataset = res.hits.hits[0]._source as DataSetEs;
      return dataset;
    } catch (e) {
      // if the error is a 404, it means the indexed is not created, so we retun an empty result
      if (e instanceof errors.ResponseError && e.meta.statusCode === 404) {
        return null;
      }
      throw e;
    }
  }

  async getById(datasetId: string): Promise<DataSetEs | null> {
    try {
      const res = await this.elastic.search<DataSetEs>({
        index: 'tut_datasets',
        size: 1,
        query: {
          match: {
            id: datasetId,
          },
        },
      });

      if (!res.hits.hits.length) return null;
      const dataset = res.hits.hits[0]._source as DataSetEs;
      return dataset;
    } catch (e) {
      // if the error is a 404, it means the indexed is not created, so we retun an empty result
      if (e instanceof errors.ResponseError && e.meta.statusCode === 404) {
        return null;
      }
      throw e;
    }
  }

  async getAll(user?: UserData): Promise<DataSetEs[]> {
    try {
      const res = await this.elastic.search<DataSetEs>({
        index: 'tut_datasets',
        query:
          user && user.role === 'serverAdmin'
            ? undefined
            : {
                bool: {
                  filter: {
                    bool: {
                      should: [
                        { term: { isPublic: true } },
                        { terms: { id: user?.datasets.map((e) => e.id) || [] } },
                      ],
                    },
                  },
                },
              },
        size: 9999,
      });
      return res.hits.hits.map((h) => h._source as DataSetEs);
    } catch (e) {
      // if the error is a 404, it means the indexed is not created, so we retun an empty result
      if (e instanceof errors.ResponseError && e.meta.statusCode === 404) {
        return [];
      }
      throw e;
    }
  }

  private async checkAcl(dataset: DataSetEs, token?: string, role?: string) {
    // Check ACL
    if (!dataset.isPublic) {
      const user = await this.user.whoami(token);

      // if private and no user => 401
      if (!user) throw Boom.unauthorized();

      // if user is not linked to a dataset and it's not an admin => 403
      if (!user.datasets.map((d) => d.id).includes(dataset.id) && user.role !== 'serverAdmin')
        throw Boom.forbidden();

      if (role) {
        const neededAclLevel = USER_ROLES.indexOf(role) || USER_ROLES.length;
        const userAclLevel = USER_ROLES.findIndex((r) => r === user.role);
        if (userAclLevel > neededAclLevel) throw Boom.forbidden();
      }
    } else {
      if (role) {
        const user = await this.user.whoami(token);
        if (!user) throw Boom.unauthorized();
        const neededAclLevel = USER_ROLES.indexOf(role) || USER_ROLES.length;
        const userAclLevel = USER_ROLES.findIndex((r) => r === user.role);
        if (userAclLevel > neededAclLevel) throw Boom.forbidden();
      }
    }

    return dataset;
  }
}

import Boom from '@hapi/boom';
import { Request as ExpressRequest } from 'express';
import { type ChatMessage } from 'llamaindex';
import { Body, Controller, Get, Path, Post, Produces, Request, Route } from 'tsoa';

import config from '../config';
import { Chatbot } from '../services/chatbot';
import { DatasetsService } from '../services/data/datasetsService';
import { user } from '../services/user';
import { type TextChunk, writeStream } from '../utils';

@Route('api/datasets')
export class DatasetsController extends Controller {
  dataset = new DatasetsService();
  user = user;

  @Get('/')
  public async listDatasets(@Request() request: ExpressRequest) {
    const currentUser = await this.user.whoami(request.cookies[config.sessionCookieName]);
    return this.dataset.getAll(currentUser);
  }

  @Get('{datasetSlug}')
  public async getDataset(@Request() request: ExpressRequest, @Path() datasetSlug: string) {
    return this.dataset.getAndcheckDatasetAclBySlug(
      datasetSlug,
      request.cookies[config.sessionCookieName],
    );
  }

  // Check
  // - https://ai-sdk.dev/cookbook/api-servers/express
  // - https://github.com/run-llama/chat-ui/blob/main/apps/web/app/utils.ts
  @Post('{datasetSlug}/chatbot')
  @Produces('text/event-stream')
  public async chatbot(
    @Request() request: ExpressRequest,
    @Path() datasetSlug: string,
    @Body()
    body: {
      query: string;
      history?: ChatMessage[];
      textUnitIds?: string[];
    },
  ) {
    // Checking dataset
    const dataset = await this.dataset.getAndcheckDatasetAclBySlug(
      datasetSlug,
      request.cookies[config.sessionCookieName],
    );
    if (dataset.ragFeature !== true)
      throw Boom.notFound(`RAG feature is not eanbled for dataset ${dataset.name}`);

    // Calling the LLM
    const chat = await Chatbot.getInstance({
      datasetSlug,
      textUnitIds: body.textUnitIds,
      chatHistory: body.history,
    });
    const llmResponse = await chat.sendMessage(body.query);

    // Give correct headers
    const response = request.res!;
    response.setHeader('Content-Type', 'text/event-stream');
    response.setHeader('Connection', 'keep-alive');
    response.flushHeaders();

    // Be able to abort the query
    const abortController = new AbortController();
    const { signal } = abortController;
    request.on('close', () => abortController.abort());
    signal.addEventListener('abort', () => {
      response.end();
    });

    // Stream the LLM response
    const messageId = crypto.randomUUID();
    const startChunk: TextChunk = { id: messageId, type: 'text-start' };
    writeStream(response, startChunk);
    for await (const chunck of llmResponse) {
      writeStream(response, {
        id: messageId,
        type: 'text-delta',
        delta: chunck.delta,
      });
    }

    response.end();
  }
}

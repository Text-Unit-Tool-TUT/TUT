import { ElasticSearchVectorStore } from '@llamaindex/elastic-search';
import { Ollama, OllamaEmbedding } from '@llamaindex/ollama';
import {
  type BaseChatEngine,
  type ChatMessage,
  type EngineResponse,
  Settings,
  VectorStoreIndex,
} from 'llamaindex';

import config from '../../config';
import { TutChatEngine } from './TutChatEngine';

Settings.embedModel = new OllamaEmbedding({
  model: config.ollama.model,
  config: {
    host: config.ollama.url,
  },
});
Settings.llm = new Ollama({
  model: config.ollama.model,
  config: {
    host: config.ollama.url,
  },
});

export class Chatbot {
  chatEngine: BaseChatEngine;

  /**
   * Get an instance of the chatbot.
   *
   * Note: this pattern is needed because to build the vectore store we need an async function.
   */
  static async getInstance({
    datasetSlug,
    textUnitIds,
    chatHistory = [],
  }: {
    datasetSlug: string;
    textUnitIds?: string[];
    chatHistory?: ChatMessage[];
  }): Promise<Chatbot> {
    const kbVectorStore = new ElasticSearchVectorStore({
      esUrl: config.elastic.host,
      indexName: `tut_${datasetSlug}_textunit_nodes_vector`,
      vectorField: 'vector',
      textField: 'content',
    });
    const kbVectorStoreIndex = await VectorStoreIndex.fromVectorStore(kbVectorStore);

    return new Chatbot({ vectorStoreIndex: kbVectorStoreIndex, textUnitIds, chatHistory });
  }

  /**
   * Default constructor.
   *
   * @param vectorStoreIndex: the vector index to use
   * @param chatHistory: the previous conversation
   */
  private constructor({
    vectorStoreIndex,
    chatHistory,
    textUnitIds,
  }: {
    vectorStoreIndex: VectorStoreIndex;
    chatHistory: ChatMessage[];
    textUnitIds?: string[];
  }) {
    this.chatEngine = new TutChatEngine({
      vectorStoreIndex,
      chatHistory,
      skipCondense: true,
      textUnitIds,
    });
  }

  /**
   * Send a message to the chat bot.
   */
  async sendMessage(message: string): Promise<AsyncIterable<EngineResponse>> {
    return await this.chatEngine.chat({ message, stream: true });
  }
}

// DEBUG
// ~~~~~~~~
// Settings.callbackManager.on('llm-start', (event) =>
//   console.log('llm-start', JSON.stringify(omit(event.detail, ['nodes']), null, 2)),
// );
// Settings.callbackManager.on('llm-end', (event) =>
//   console.log('llm-end', JSON.stringify(omit(event.detail, ['nodes']), null, 2)),
// );
// Settings.callbackManager.on('llm-tool-call', (event) =>
//   console.log('llm-tool-call', JSON.stringify(omit(event.detail, ['nodes']), null, 2)),
// );
// Settings.callbackManager.on('llm-tool-result', (event) =>
//   console.log('llm-tool-result', JSON.stringify(omit(event.detail, ['nodes']), null, 2)),
// );
// Settings.callbackManager.on('llm-stream', (event) =>
//   console.log('llm-stream', JSON.stringify(omit(event.detail, ['nodes']), null, 2)),
// );
// Settings.callbackManager.on('chunking-start', (event) =>
//   console.log('chunking-start', JSON.stringify(omit(event.detail, ['nodes']), null, 2)),
// );
// Settings.callbackManager.on('chunking-end', (event) =>
//   console.log('chunking-end', JSON.stringify(omit(event.detail, ['nodes']), null, 2)),
// );
// Settings.callbackManager.on('node-parsing-start', (event) =>
//   console.log('node-parsing-start', event),
// );
// Settings.callbackManager.on('node-parsing-end', (event) =>
//   console.log('node-parsing-end', event),
// );
// Settings.callbackManager.on('query-start', (event) =>
//   console.log('query-start', JSON.stringify(omit(event.detail, ['nodes']), null, 2)),
// );
// Settings.callbackManager.on('query-end', (event) =>
//   console.log('query-end', JSON.stringify(omit(event.detail, ['nodes']), null, 2)),
// );
// Settings.callbackManager.on('synthesize-start', (event) =>
//   console.log('synthesize-start', JSON.stringify(omit(event.detail, ['nodes']), null, 2)),
// );
// Settings.callbackManager.on('synthesize-end', (event) =>
//   console.log('synthesize-end', JSON.stringify(omit(event.detail, ['nodes']), null, 2)),
// );
// Settings.callbackManager.on('retrieve-start', (event) =>
//   console.log('retrieve-start', JSON.stringify(omit(event.detail, ['nodes']), null, 2)),
// );
// Settings.callbackManager.on('retrieve-end', (event) =>
//   console.log('retrieve-end', JSON.stringify(omit(event.detail, ['nodes']), null, 2)),
// );
// Settings.callbackManager.on('agent-start', (event) =>
//   console.log('agent-start', JSON.stringify(omit(event.detail, ['nodes']), null, 2)),
// );
// Settings.callbackManager.on('agent-end', (event) =>
//   console.log('agent-end', JSON.stringify(omit(event.detail, ['nodes']), null, 2)),
// );

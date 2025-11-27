import { ElasticSearchVectorStore } from '@llamaindex/elastic-search';
import { Ollama, OllamaEmbedding } from '@llamaindex/ollama';
import {
  type ChatMessage,
  ContextChatEngine,
  type EngineResponse,
  Settings,
  VectorStoreIndex,
} from 'llamaindex';

import config from '../config';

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
  chatEngine: ContextChatEngine;

  static async getInstance(datasetSlug: string): Promise<Chatbot> {
    // Vectore store for the dataset
    const vectorStore = new ElasticSearchVectorStore({
      esUrl: config.elastic.host,
      indexName: `tut_${datasetSlug}_textunit_nodes_vector`,
      vectorField: 'vector',
      textField: 'content',
    });

    const index = await VectorStoreIndex.fromVectorStore(vectorStore);

    // Create chatbot instance
    return new Chatbot(index);
  }

  constructor(index: VectorStoreIndex) {
    this.chatEngine = index.asChatEngine({
      similarityTopK: 10,
      systemPrompt:
        'Based on the retrieved context: {retrieved documents}, answer the question {query} step by step, first identifying key facts, then reasoning through the answer.',
    });
  }

  async sendMessage(
    message: string,
    history?: ChatMessage[],
  ): Promise<AsyncIterable<EngineResponse>> {
    return await this.chatEngine.chat({ message, stream: true, chatHistory: history });
  }
}

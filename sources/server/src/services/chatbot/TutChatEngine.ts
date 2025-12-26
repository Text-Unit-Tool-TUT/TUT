import {
  BaseChatEngine,
  type NonStreamingChatEngineParams,
  type StreamingChatEngineParams,
} from '@llamaindex/core/chat-engine';
import type { ChatMessage, LLM } from '@llamaindex/core/llms';
import { Memory, createMemory } from '@llamaindex/core/memory';
import type { BaseQueryEngine } from '@llamaindex/core/query-engine';
import type { EngineResponse } from '@llamaindex/core/schema';
import { extractText, messagesToHistory, streamReducer } from '@llamaindex/core/utils';
import { Settings, type VectorStoreIndex } from 'llamaindex';

import { DEFAULT_CONDENSE_PROMPT_TEMPLATE } from './prompt';
import { buildResponseSynthesizer } from './utils';

/**
 * Condensed Conversation & Context Chat Engine.
 * First condense a conversation and latest user message to a standalone question
 * Then build a context for the standalone question from a retriever,
 * Then pass the context along with prompt and user message to LLM to generate a response.
 *
 * https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/chat_engine/condense_plus_context.py
 *
 */
export class TutChatEngine extends BaseChatEngine {
  skipCondense: boolean = false;
  queryEngine: BaseQueryEngine;
  memory: Memory;
  llm: LLM;
  textUnitIds?: string[];

  /**
   * Default constructor for the Chat Engine
   *
   * @param init.vectorStoreIndex the ES index with vectors
   * @param init.chatHistory History of the conversation with the bot
   * @param init.systemPrompt Add a system prompt, it can be used to specify the dataset nature
   * @param init.skipCondense if true, we don't rewrite the question based on the history (ie. condense question)
   * @param init.textUnitIds A list of textunit IDS on which the user wants to chat
   *
   */
  constructor(init: {
    vectorStoreIndex: VectorStoreIndex;
    chatHistory: ChatMessage[];
    systemPrompt?: string;
    skipCondense?: boolean;
    textUnitIds?: string[];
  }) {
    super();

    this.queryEngine = init.vectorStoreIndex.asQueryEngine({
      similarityTopK: 10,
      preFilters:
        init.textUnitIds && init.textUnitIds.length > 0
          ? {
              filters: init.textUnitIds?.map((id) => ({ key: 'id', operator: '==', value: id })),
              condition: 'and',
            }
          : undefined,
      responseSynthesizer: buildResponseSynthesizer({ systemPrompt: init.systemPrompt }),
    });
    this.memory = createMemory(init.chatHistory);
    this.llm = Settings.llm;
    if (init.skipCondense === true) this.skipCondense = true;
  }

  /**
   * Ask the LLM to rewrite the current question based on the history.
   */
  private async condenseQuestion(chatHistoryMessages: ChatMessage[], question: string) {
    const chatHistoryStr = messagesToHistory(chatHistoryMessages);
    return this.llm.complete({
      prompt: DEFAULT_CONDENSE_PROMPT_TEMPLATE.format({
        question: question,
        chatHistory: chatHistoryStr,
      }),
    });
  }

  /**
   * Ask question to the AI bot.
   */
  chat(params: NonStreamingChatEngineParams): Promise<EngineResponse>;
  chat(params: StreamingChatEngineParams): Promise<AsyncIterable<EngineResponse>>;
  async chat(
    params: NonStreamingChatEngineParams | StreamingChatEngineParams,
  ): Promise<EngineResponse | AsyncIterable<EngineResponse>> {
    const { message, stream } = params;
    const chatHistory = params.chatHistory
      ? params.chatHistory instanceof Memory
        ? params.chatHistory
        : createMemory(params.chatHistory)
      : this.memory;
    const chatHistoryMessages = await chatHistory.getLLM();

    // Recompute the question if needed
    let question = extractText(message);
    if (this.skipCondense || chatHistoryMessages.length === 0) {
      question = (await this.condenseQuestion(chatHistoryMessages, extractText(question))).text;
      await chatHistory.add({ content: message, role: 'user' });
    }

    // Stream response
    if (stream) {
      const stream = await this.queryEngine.query({
        query: question,
        stream: true,
      });
      return streamReducer({
        stream,
        initialValue: '',
        reducer: (accumulator, part) => (accumulator += extractText(part.message.content)),
        finished: (accumulator) => {
          void chatHistory.add({ content: accumulator, role: 'assistant' });
        },
      });
    }

    // NO Stream response
    const response = await this.queryEngine.query({
      query: question,
    });
    await chatHistory.add({
      content: response.message.content,
      role: 'assistant',
    });

    return response;
  }

  /**
   * Get the conversation history.
   */
  get chatHistory() {
    return this.memory.getLLM();
  }

  /**
   * Reset the memory of the chatbot
   */
  reset() {
    void this.memory.clear();
  }
}

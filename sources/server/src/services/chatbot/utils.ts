import { PromptTemplate, getResponseSynthesizer } from 'llamaindex';

import {
  DEFAULT_QA_PROMPT_TEMPLATE,
  DEFAULT_REFINE_PROMPT_TEMPLATE,
  DEFAULT_SUMMARY_PROMPT_TEMPLATE,
} from './prompt';

export function buildResponseSynthesizer(opts: {
  systemPrompt?: string;
  refineTemplate?: PromptTemplate<['query', 'existingAnswer', 'context']>;
  summaryTemplate?: PromptTemplate<['context', 'query']>;
  textQATemplate?: PromptTemplate<['context', 'query']>;
}) {
  const systemPrompt = opts.systemPrompt || '';
  const refineTemplate = opts.refineTemplate || DEFAULT_REFINE_PROMPT_TEMPLATE;
  const summaryTemplate = opts.summaryTemplate || DEFAULT_SUMMARY_PROMPT_TEMPLATE;
  const textQATemplate = opts.textQATemplate || DEFAULT_QA_PROMPT_TEMPLATE;

  return getResponseSynthesizer('tree_summarize', {
    refineTemplate: new PromptTemplate<['query', 'existingAnswer', 'context']>({
      template: `${systemPrompt}${refineTemplate.template}`,
    }),
    summaryTemplate: new PromptTemplate<['context', 'query']>({
      template: `${summaryTemplate.template}`,
      templateVars: ['context', 'query'],
    }),
    textQATemplate: new PromptTemplate<['context', 'query']>({
      template: `${systemPrompt}${textQATemplate.template}`,
    }),
  });
}

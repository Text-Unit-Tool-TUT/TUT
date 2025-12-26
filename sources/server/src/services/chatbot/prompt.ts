import { PromptTemplate } from 'llamaindex';

export const DEFAULT_REFINE_PROMPT_TEMPLATE = new PromptTemplate<
  ['query', 'existingAnswer', 'context']
>({
  template: `
    The original query is as follows: {query}
    The following is a friendly conversation between a user and an AI assistant.
    The assistant is talkative and provides lots of specific details from its context.
    If the assistant does not know the answer to a question, it truthfully says it
    does not know.

    Here are the relevant documents for the context:

    {context}

    Existing Answer:
    {existingAnswer}

    Instruction: Refine the existing answer using the provided context to assist the user.
    If the context isn't helpful, just repeat the existing answer and nothing more.`,
});

export const DEFAULT_CONDENSE_PROMPT_TEMPLATE = new PromptTemplate<['chatHistory', 'question']>({
  template: `
    The following is a friendly conversation between a user and an AI assistant, and a follow up question from user.
    Rephrase the follow up question to be a standalone question.

    <Chat History>
    {chatHistory}

    <Follow Up Message>
    {question}

    Returns only the standalone question`,
});

export const DEFAULT_SUMMARY_PROMPT_TEMPLATE = new PromptTemplate<['context', 'query']>({
  template: `
    The following is a friendly conversation between a user and an AI assistant.
    The assistant is talkative and provides lots of specific details from its context.
    If the assistant does not know the answer to a question, it truthfully says it
    does not know.

    Here are the relevant documents for the context:

    ---------------------
    {context}
    ---------------------

    ## Instruction 

    Based on the above documents, provide a detailed answer for the user question below.
    Try to include as many key details as possible with references from the context.

    ## Reference format

    You must follow this format for references : "(id: <ID OF DOCUMENT>)", Don't add anything else.
    Example: "(id: f806572a-a1a7-476f-8146-765daf950716)"

    Now you can respond to the query: {query}
    Answer:`,
});

export const DEFAULT_QA_PROMPT_TEMPLATE = new PromptTemplate<['context', 'query']>({
  template: `The following is a friendly conversation between a user and an AI assistant.
    The assistant is talkative and provides lots of specific details from its context with references.
    If the assistant does not know the answer to a question, it truthfully says it
    does not know.

    Here are the relevant documents for the context:

    ---------------------
    {context}
    ---------------------

    ## Instruction
    
    Based on the above documents, provide a detailed answer for the user question below.
    Try to include as many key details as possible with references from the context. 
    
    ## Reference format

    You must follow this format for references : "(id: <ID OF DOCUMENT>)", Don't add anything else.
    Example: "(id: f806572a-a1a7-476f-8146-765daf950716)"

    Now you can respond to the query: : {query}
    Answer:`,
});

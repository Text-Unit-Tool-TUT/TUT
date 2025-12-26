import { type Message, TextPartType } from '@llamaindex/chat-ui';
import type { TextPart } from 'ai';
import { useCallback } from 'react';

import { useDatasetContext } from '../../core/context';
import { getDatasetLabel } from '../../utils/translate';

export function useMessageCitation() {
  const { dataset } = useDatasetContext();

  const makeMessageCitation = useCallback(
    (msg: Message) => {
      let index = 1;
      return {
        ...msg,
        parts: msg.parts.map((part) => {
          if (part.type === TextPartType) {
            const textWithCitations = (part as TextPart).text.replace(
              /\(id: (\S+)\)/g,
              (_, id) =>
                `([${getDatasetLabel(dataset, 'TextUnit')} n°${index++}](/${dataset.slug}/textunit/${id}))`,
            );
            return {
              type: TextPartType,
              text: textWithCitations,
            };
          }
          return part;
        }),
      };
    },
    [dataset],
  );

  return makeMessageCitation;
}

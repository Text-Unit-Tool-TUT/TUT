import {
  ArtifactPartUI,
  ChatMessage,
  ChatPartProvider,
  EventPartUI,
  FilePartUI,
  MarkdownPartUI,
  type Message,
  SourcesPartUI,
  SuggestionPartUI,
  type TextPart,
  useChatUI,
} from '@llamaindex/chat-ui';
import { type FC, Fragment, useEffect } from 'react';
import { FaArrowsRotate, FaRobot, FaStop } from 'react-icons/fa6';

import { useMessageCitation } from './useCitationMessage';

export const CustomChatMessages: FC = () => {
  const { messages, isLoading, status } = useChatUI();
  const parseMessage = useMessageCitation();

  useEffect(() => {
    let intervalId: number | null = null;
    if (isLoading) {
      intervalId = window.setInterval(
        () =>
          window.scrollTo({
            top: document.documentElement.scrollHeight,
            left: 0,
            behavior: 'smooth',
          }),
        500,
      );
    }
    return () => {
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [isLoading]);

  return (
    <div className="p-2">
      {messages
        .map((m) => parseMessage(m))
        .map((msg, index) => (
          <Fragment key={msg.id}>
            <ChatMessage className="p-0" message={msg} isLast={index === messages.length - 1}>
              {msg.role === 'user' ? (
                <UserChatMessage message={msg} />
              ) : (
                <SystemChatMessage
                  message={msg}
                  loading={isLoading && index === messages.length - 1}
                />
              )}
            </ChatMessage>
          </Fragment>
        ))}
      {status === 'submitted' && (
        <div className="d-flex align-items-center">
          <div className="spinner-grow spinner-grow-sm me-1" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <span>Thinking...</span>
        </div>
      )}
      {status === 'error' && <p>Sorry, an error occured during the process</p>}
    </div>
  );
};

const SystemChatMessage: FC<{ message?: Message; loading?: boolean }> = ({
  message,
  loading = false,
}) => {
  const { regenerate, stop } = useChatUI();

  return (
    <div className="d-flex gap-3 p-2" style={{ maxWidth: '80%' }}>
      <div
        className="avatar flex-grow-0 flex-shrink-0 border rounded-circle text-center"
        style={{ height: '2em', width: '2em' }}
      >
        <FaRobot size="1em" />
      </div>
      <div className="content flex-grow-1 border rounded p-2">
        {message && (
          <div>
            {message.parts.map((part, index) => (
              <ChatPartProvider key={index} value={{ part }}>
                <FilePartUI />
                <EventPartUI />
                <ArtifactPartUI />
                <SourcesPartUI />
                <SuggestionPartUI />
                <MarkdownPartUI />
              </ChatPartProvider>
            ))}
          </div>
        )}
        {loading && (
          <div className="d-flex align-items-center">
            <div className="spinner-grow me-1 spinner-grow-sm" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <span>Loading...</span>
          </div>
        )}
      </div>
      <div className="actions">
        {regenerate && message && (
          <button
            type="button"
            className="btn btn-outline-primary btn-sm"
            onClick={() => regenerate({ messageId: message.id })}
          >
            <FaArrowsRotate />
          </button>
        )}
        {stop && loading && (
          <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => stop()}>
            <FaStop />
          </button>
        )}
      </div>
    </div>
  );
};

const UserChatMessage: FC<{ message: Message }> = ({ message }) => {
  return (
    <div className="d-flex justify-content-end py-2">
      <div className="rounded p-2 bg-dark text-white" style={{ maxWidth: '80%', width: 'auto' }}>
        <p className="m-0">
          {message.parts
            .filter((part) => part.type === 'text')
            .map((part) => (part as TextPart).text)
            .join('')}
        </p>
      </div>
    </div>
  );
};

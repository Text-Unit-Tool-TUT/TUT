import { useChat } from '@ai-sdk/react';
import { ChatInput, ChatSection } from '@llamaindex/chat-ui';
import { DefaultChatTransport, type TextUIPart } from 'ai';
import { last, take } from 'lodash';
import { type FC } from 'react';
import { FaHome, FaPlay } from 'react-icons/fa';

import { Breadcrumb } from '../../components/Breadcrumb';
import NavBar from '../../components/layout/NavBar';
import { useDatasetContext } from '../../core/context';
import { getDatasetURL } from '../../core/router';
import { getDatasetLabel } from '../../utils/translate';
import { CustomChatMessages } from './CustomMessage';

export const ChatPage: FC = () => {
  const { dataset } = useDatasetContext();
  const handler = useChat({
    messages: [],
    transport: new DefaultChatTransport({
      api: `/api/datasets/${dataset.slug}/chatbot`,
      prepareSendMessagesRequest: (data) => {
        const { api, credentials, headers, messages } = data;
        const history = messages.map((msg) => {
          return {
            role: msg.role,
            content: msg.parts
              .filter((e) => e.type === 'text')
              .map((e) => (e as TextUIPart).text)
              .join(''),
          };
        });

        return {
          api,
          credentials,
          headers,
          body: { query: last(history)!.content, history: take(history, history.length - 1) },
        };
      },
    }),
  });

  return (
    <>
      <NavBar fluid currentPage="datasets" />

      <header className="container-fluid my-4">
        <Breadcrumb
          items={[
            { url: '/', content: <FaHome />, title: 'TUT Welcome' },
            { url: getDatasetURL(dataset.slug), title: dataset.name, content: dataset.name },
            { content: `${getDatasetLabel(dataset, 'Chatbot')}` },
          ]}
        />
      </header>

      <header className="container my-4">
        <h1>{getDatasetLabel(dataset, 'Chatbot')}</h1>
      </header>

      <main className="container">
        <section className="row-fluid">
          <ChatSection handler={handler} className="overflow-hidden col-12 p-0">
            <div style={{ marginBottom: '100px' }}>
              <CustomChatMessages />
            </div>

            <ChatInput className="p-2 gap-0 ">
              <ChatInput.Form className=" gap-0 fixed-bottom container">
                <div className="row-fluid p-2 position-relative">
                  <ChatInput.Field className="form-control flex-grow bg-light p-3 pe-3 rounded-4 no-resize" />
                  <button
                    style={{ width: '2em', height: '2em' }}
                    className="btn btn-primary rounded-circle d-flex justify-content-center align-items-center position-absolute bottom-0 end-0 m-3 p-1"
                    type="submit"
                  >
                    <FaPlay className="m-1" style={{ paddingLeft: '2px' }} />
                  </button>
                </div>
              </ChatInput.Form>
            </ChatInput>
          </ChatSection>
        </section>
      </main>
    </>
  );
};

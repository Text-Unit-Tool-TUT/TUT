import { useChat } from '@ai-sdk/react';
import { ChatInput, ChatSection } from '@llamaindex/chat-ui';
import { searchToState } from '@ouestware/facets-client';
import { useAsyncMemo } from '@ouestware/hooks';
import { LoaderFill } from '@ouestware/loaders';
import { DefaultChatTransport, type TextUIPart } from 'ai';
import { last, take } from 'lodash';
import { type FC, useMemo } from 'react';
import { FaHome, FaPlay } from 'react-icons/fa';
import { LuBotMessageSquare } from 'react-icons/lu';
import { useLocation } from 'react-router';
import { Link } from 'react-router-dom';

import { Breadcrumb } from '../../components/Breadcrumb';
import { NotFound } from '../../components/error/404';
import NavBar from '../../components/layout/NavBar';
import { getAllTextUnitsIDs } from '../../core/api';
import { useDatasetContext } from '../../core/context';
import { getDatasetURL } from '../../core/router';
import { getDatasetLabel } from '../../utils/translate';
import { CustomChatMessages } from './CustomMessage';

export const ChatPage: FC = () => {
  const { search } = useLocation();
  const { dataset, facets } = useDatasetContext();
  const searchParams = useMemo(
    () => searchToState(new URLSearchParams(search), facets),
    [facets, search],
  );

  const textUnitIds = useAsyncMemo(async () => {
    if (!searchParams.query && !searchParams.filters) return undefined;
    const { ids } = await getAllTextUnitsIDs({
      datasetSlug: dataset.slug,
      query: searchParams.query,
      filters: searchParams.filters,
    });
    return ids;
  }, [dataset.slug, searchParams.filters, searchParams.query]);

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
          body: {
            query: last(history)!.content,
            history: take(history, history.length - 1),
            textUnitIds: textUnitIds.type === 'ready' ? textUnitIds.data : undefined,
          },
        };
      },
    }),
  });

  return dataset.ragFeature ? (
    <>
      <NavBar fluid currentPage="datasets" />

      <header className="container my-4">
        <Breadcrumb
          items={[
            { url: '/', content: <FaHome />, title: 'TUT Welcome' },
            { url: getDatasetURL(dataset.slug), title: dataset.name, content: dataset.name },
            { content: `${getDatasetLabel(dataset, 'Chatbot')}` },
          ]}
        />
      </header>

      <header className="container my-4">
        <h1>
          <LuBotMessageSquare /> {getDatasetLabel(dataset, 'Chatbot')}
        </h1>
        {textUnitIds.type === 'ready' && (
          <>
            {textUnitIds.data && textUnitIds.data.length > 0 ? (
              <h2 className="text-body-secondary fs-5">
                Ask any questions related to the{' '}
                <Link to={`/${dataset.slug}${search}`}>
                  {textUnitIds.data.length}{' '}
                  {getDatasetLabel(dataset, 'TextUnit', textUnitIds.data.length > 1)}
                </Link>
              </h2>
            ) : (
              <h2 className="text-body-secondary fs-5">Ask any questions related to the dataset</h2>
            )}
          </>
        )}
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
          {textUnitIds.type === 'loading' && <LoaderFill />}
        </section>
      </main>
    </>
  ) : (
    <NotFound message={`RAG feature is not enabled on dataset ${dataset.name}`} />
  );
};

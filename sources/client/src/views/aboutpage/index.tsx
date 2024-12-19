import { DocumentRenderer } from '@keystone-6/document-renderer';
import { FC } from 'react';
import { FaHome } from 'react-icons/fa';
import { useLoaderData } from 'react-router-typesafe';

import { Breadcrumb } from '../../components/Breadcrumb';
import NavBar from '../../components/layout/NavBar';
import { aboutPageLoader } from './aboutPageLoader';

const AboutPage: FC = () => {
  const { content } = useLoaderData<typeof aboutPageLoader>();

  return (
    <>
      <NavBar currentPage="about" />
      <header className="container my-4">
        <Breadcrumb
          items={[{ url: '/', content: <FaHome />, title: 'TUT Welcome' }, { content: 'About' }]}
        />
      </header>

      <main className="container">
        <div className="row">
          <DocumentRenderer document={content} />
        </div>
      </main>
    </>
  );
};

export default AboutPage;

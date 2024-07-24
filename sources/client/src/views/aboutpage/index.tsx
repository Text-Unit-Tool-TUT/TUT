import { DocumentRenderer } from '@keystone-6/document-renderer';
import { FC } from 'react';
import { useLoaderData } from 'react-router-typesafe';

import NavBar from '../../components/layout/NavBar';
import { aboutPageLoader } from './aboutPageLoader';

const AboutPage: FC = () => {
  const { content } = useLoaderData<typeof aboutPageLoader>();

  return (
    <>
      <NavBar currentPage="about" />

      <main className="container">
        <div className="row">
          <DocumentRenderer document={content} />
        </div>
      </main>
    </>
  );
};

export default AboutPage;

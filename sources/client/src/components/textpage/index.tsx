import { FC } from 'react';
import { useParams } from 'react-router';
import { useLoaderData } from 'react-router-dom';

import TextUnitFull from '../data/TextUnitFull';
import { TextPagePayload } from './types';

const TextPage: FC = () => {
  const { dataset = '' } = useParams();
  const { textUnit } = useLoaderData() as TextPagePayload;

  return (
    <main className="container">
      <section className="row">
        <TextUnitFull dataset={dataset} textUnit={textUnit} />
      </section>
    </main>
  );
};

export default TextPage;

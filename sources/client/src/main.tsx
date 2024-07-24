import React from 'react';
import ReactDOM from 'react-dom/client';

import './styles/index.scss';
import Root from './views/Root';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
);

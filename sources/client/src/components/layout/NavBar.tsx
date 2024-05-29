import cx from 'classnames';
import { FC, useState } from 'react';

const PAGES = [
  { id: 'datasets', label: 'All datasets', href: '/' },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'sources', label: 'Sources', href: 'https://github.com/ouestware/TUT' },
];

const NavBar: FC<{ currentPage?: string; fluid?: boolean }> = ({ currentPage, fluid }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-primary">
      <nav className="navbar navbar-dark navbar-expand-lg bg-primary">
        <div className={fluid ? 'container-fluid' : 'container'}>
          <a className="navbar-brand" href="/">
            TUT
          </a>
          <button
            className="navbar-toggler"
            type="button"
            aria-controls="navbarSupportedContent"
            aria-expanded={expanded}
            aria-label="Toggle navigation"
            onClick={() => setExpanded((e) => !e)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div
            className={cx('navbar-collapse', expanded ? 'expanded' : 'collapse')}
            id="navbarSupportedContent"
          >
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {PAGES.map(({ id, label, href }) => (
                <li key={id} className="nav-item">
                  <a
                    className={cx('nav-link', currentPage === id && 'active')}
                    aria-current={currentPage === id ? 'page' : undefined}
                    href={href}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default NavBar;

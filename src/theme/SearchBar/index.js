import React, {useId, useMemo, useState} from 'react';
import Link from '@docusaurus/Link';
import {useHistory} from '@docusaurus/router';
import styles from './styles.module.css';

const pages = [
  {
    title: 'Introduction',
    description: 'What the CNC Knowledge Base contains and how it is organized.',
    href: '/docs/intro',
    keywords: 'overview getting started documentation portal',
  },
  {
    title: 'How to use this portal',
    description: 'Run the Knowledge Base locally and find your way around.',
    href: '/docs/development/how-to-use',
    keywords: 'local install run npm localhost',
  },
  {
    title: 'How to contribute',
    description: 'Add and update documentation in the repository.',
    href: '/docs/development/how-to-contribute',
    keywords: 'write article markdown docs contribution',
  },
  {
    title: 'Coding Guidelines',
    description: 'Shared coding conventions and development standards.',
    href: '/docs/development/coding-guidelines',
    keywords: 'code standards development',
  },
  {
    title: 'HTML Design System Template',
    description: 'Document Figma-derived tokens and HTML/CSS implementation details.',
    href: '/docs/html/design-system-template',
    keywords: 'HTML CSS Figma typography colors spacing responsive design tokens',
  },
  {
    title: 'UI/UX Standards Guide',
    description: 'Figma standards for typography, color, layout, and accessibility.',
    href: '/docs/figma-design-standards/figma-design-standards-guide',
    keywords: 'Figma design interface user experience accessibility responsive',
  },
  {
    title: 'WordPress Admin Panel Guide',
    description: 'Manage WordPress pages, posts, media, and site content.',
    href: '/docs/wordpress/admin-panel-guide',
    keywords: 'dashboard wp-admin content media editor',
  },
  {
    title: 'WordPress Checklist',
    description: 'Pre-delivery, deployment, and WooCommerce checks.',
    href: '/docs/wordpress/checklist',
    keywords: 'QA launch testing quality assurance delivery WooCommerce',
  },
  {
    title: 'WordPress Theme Development Guide',
    description: 'Reusable architecture for modular WordPress themes.',
    href: '/docs/wordpress/theme-development-guide',
    keywords: 'PHP theme ACF templates components development',
  },
];

function normalize(value) {
  return value.toLocaleLowerCase().trim();
}

export default function SearchBar() {
  const history = useHistory();
  const resultsId = `docs-search-results-${useId().replace(/:/g, '')}`;
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const results = useMemo(() => {
    const normalizedQuery = normalize(query);
    if (!normalizedQuery) return [];

    const terms = normalizedQuery.split(/\s+/);
    return pages
      .map((page) => {
        const title = normalize(page.title);
        const content = normalize(`${page.title} ${page.description} ${page.keywords}`);
        const matches = terms.every((term) => content.includes(term));
        const score = title === normalizedQuery ? 3 : title.startsWith(normalizedQuery) ? 2 : title.includes(normalizedQuery) ? 1 : 0;
        return {page, matches, score};
      })
      .filter((result) => result.matches)
      .sort((a, b) => b.score - a.score || a.page.title.localeCompare(b.page.title))
      .slice(0, 6)
      .map(({page}) => page);
  }, [query]);

  function handleSubmit(event) {
    event.preventDefault();
    if (results[0]) {
      history.push(results[0].href);
      setIsOpen(false);
      setQuery('');
    }
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      setQuery('');
      setIsOpen(false);
    }
  }

  return (
    <form
      className={styles.search}
      role="search"
      onSubmit={handleSubmit}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }}>
      <label className={styles.visuallyHidden} htmlFor={resultsId}>
        Search documentation
      </label>
      <span className={styles.searchIcon} aria-hidden="true">
        <svg viewBox="0 0 24 24" focusable="false">
          <circle cx="10.8" cy="10.8" r="6.3" />
          <path d="m15.5 15.5 4.2 4.2" />
        </svg>
      </span>
      <input
        id={resultsId}
        className={styles.input}
        type="search"
        value={query}
        placeholder="Search documentation"
        autoComplete="off"
        aria-autocomplete="list"
        aria-controls={resultsId + '-list'}
        aria-expanded={isOpen && query.length > 0}
        onFocus={() => setIsOpen(true)}
        onKeyDown={handleKeyDown}
        onChange={(event) => {
          setQuery(event.target.value);
          setIsOpen(true);
        }}
      />
      {isOpen && query.length > 0 && (
        <div className={styles.results}>
          {results.length > 0 ? (
            <ul id={resultsId + '-list'} className={styles.resultList} aria-label="Search results">
              {results.map((result) => (
                <li key={result.href}>
                  <Link className={styles.resultLink} to={result.href} onClick={() => setQuery('')}>
                    <span className={styles.resultTitle}>{result.title}</span>
                    <span className={styles.resultDescription}>{result.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.noResults} role="status">
              No matching guides found. Try another phrase.
            </p>
          )}
          <p className={styles.searchHint}>Press Enter to open the best match</p>
        </div>
      )}
    </form>
  );
}

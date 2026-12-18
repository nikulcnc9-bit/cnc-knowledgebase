import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

const categories = [
  {
    number: '01',
    title: 'WordPress',
    description:
      'Build, manage, and ship WordPress sites with practical development guides and checklists.',
    href: '/docs/category/wordpress',
    links: [
      {label: 'Theme development', href: '/docs/wordpress/theme-development-guide'},
      {label: 'Site checklist', href: '/docs/wordpress/checklist'},
      {label: 'Admin panel guide', href: '/docs/wordpress/admin-panel-guide'},
    ],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Z" />
        <path d="m7.2 7.7 3.1 9.1 2.2-6.2 2.2 6.2 2.1-6.1M9 7.6h2.4m3.2 0H17" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Design',
    description:
      'Set practical standards for typography, color, spacing, accessibility, and responsive design.',
    href: '/docs/category/design',
    links: [
      {label: 'UI/UX standards', href: '/docs/figma-design-standards/figma-design-standards-guide'},
    ],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 12a3.5 3.5 0 1 1 3.5-3.5H12V12Zm0 0a3.5 3.5 0 1 1-3.5 3.5H12V12Zm0 0a3.5 3.5 0 1 1 3.5 3.5V12H12Zm0-3.5A3.5 3.5 0 1 1 8.5 5H12v3.5Z" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'HTML & CSS',
    description:
      'Translate Figma designs into a consistent, accessible HTML and CSS implementation.',
    href: '/docs/category/html--css',
    links: [
      {label: 'Design system template', href: '/docs/html/design-system-template'},
      {label: 'Blog heading tag guidelines', href: '/docs/html/blog-heading-tag-guidelines'},
    ],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-2-12-3 14" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Development',
    description:
      'Find the shared conventions and contribution steps that help keep work maintainable.',
    href: '/docs/category/development',
    links: [
      {label: 'Git workflow', href: '/docs/development/git-workflow'},
      {label: 'Code review checklist', href: '/docs/development/code-review-checklist'},
      {label: 'How to contribute', href: '/docs/development/how-to-contribute'},
    ],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="m8.5 7-5 5 5 5m7-10 5 5-5 5m-2.1-12-2.8 14" />
      </svg>
    ),
  },
  {
    number: '05',
    title: 'AI Tools',
    description:
      'Explore AI tools grouped for research, coding, design, writing, and creative work.',
    href: '/docs/category/ai-tools',
    links: [
      {label: 'AI tools directory', href: '/docs/ai-tools/ai-tools-directory'},
    ],
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
        <path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" />
      </svg>
    ),
  },
];

function TopicCard({category}) {
  return (
    <article className={styles.topicCard}>
      <div className={styles.cardTopline}>
        <span className={styles.cardNumber}>{category.number}</span>
        <span className={styles.cardIcon}>{category.icon}</span>
      </div>
      <Heading as="h3" className={styles.cardTitle}>
        <Link to={category.href}>{category.title}</Link>
      </Heading>
      <p className={styles.cardDescription}>{category.description}</p>
      <ul className={styles.cardLinks}>
        {category.links.map((item) => (
          <li key={item.href}>
            <Link to={item.href}>
              {item.label}
              <span aria-hidden="true">↗</span>
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();

  return (
    <header className={styles.hero}>
      <div className={clsx('container', styles.heroInner)}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowMark} aria-hidden="true" />
            Code &amp; Core / Internal documentation
          </p>
          <Heading as="h1" className={styles.heroTitle}>
            Your next clear answer starts here.
          </Heading>
          <p className={styles.heroDescription}>
            {siteConfig.tagline}. Find practical guides, standards, and checklists
            for the work you do every day.
          </p>
          <div className={styles.heroActions}>
            <Link className={clsx('button button--lg', styles.primaryButton)} to="/docs/intro">
              Explore the knowledge base <span aria-hidden="true">→</span>
            </Link>
            <Link className={styles.secondaryLink} to="/docs/development/how-to-use">
              How to use this portal
            </Link>
          </div>
        </div>
        <div className={styles.heroAside} aria-hidden="true">
          <span className={styles.asideLabel}>A shared place to</span>
          <span className={styles.asideLine}>learn.</span>
          <span className={styles.asideLine}>build.</span>
          <span className={clsx(styles.asideLine, styles.asideAccent)}>deliver.</span>
          <span className={styles.asideRule} />
          <span className={styles.asideFoot}>CNC / KNOWLEDGE BASE</span>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  return (
    <Layout
      title="Knowledge Base"
      description="Practical WordPress, Figma, and developer guides for Code & Core teams.">
      <HomepageHeader />
      <main className={styles.main}>
        <section className={clsx('container', styles.topics)} aria-labelledby="topics-heading">
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow}>Find what you need</p>
              <Heading as="h2" id="topics-heading" className={styles.sectionTitle}>
                Browse by topic
              </Heading>
            </div>
            <Link className={styles.allDocsLink} to="/docs/intro">
              View all documentation <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className={styles.topicGrid}>
            {categories.map((category) => (
              <TopicCard key={category.number} category={category} />
            ))}
          </div>
        </section>

        <section className={styles.contribute} aria-labelledby="contribute-heading">
          <div className={clsx('container', styles.contributeInner)}>
            <div>
              <p className={styles.sectionEyebrow}>Keep it useful</p>
              <Heading as="h2" id="contribute-heading" className={styles.contributeTitle}>
                Have a better way to do it?
              </Heading>
              <p className={styles.contributeDescription}>
                Help the team by improving an existing guide or contributing a new one.
              </p>
            </div>
            <Link className={styles.contributeButton} to="/docs/development/how-to-contribute">
              Read contribution guide <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}

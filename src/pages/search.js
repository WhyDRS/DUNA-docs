import {useState} from 'react';
import Link from '@docusaurus/Link';
import {usePluginData} from '@docusaurus/useGlobalData';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import search from '@site/src/search/index.cjs';

export default function SearchPage() {
  const {entries} = usePluginData('whydrs-site-search');
  const [query, setQuery] = useState('');
  const results = search.matchingEntries(entries, query);
  return (
    <Layout title="Search" description="Find WhyDRS documentation, meeting pages and blog posts.">
      <main className="container margin-vert--lg">
        <Heading as="h1">Search WhyDRS</Heading>
        <p>Search the titles and descriptions of public docs, meetings, and blog posts.</p>
        <label htmlFor="site-search-input">Search terms</label>
        <input
          className="navbar__search-input margin-left--sm"
          id="site-search-input"
          type="search"
          maxLength={120}
          value={query}
          onChange={event => setQuery(event.target.value)}
        />
        <p className="margin-top--md" role="status">
          {query.trim() ? `${results.length} matching ${results.length === 1 ? 'page' : 'pages'}` : 'Enter a term to begin.'}
        </p>
        <ul>
          {results.map(({title, permalink, description}) => (
            <li key={permalink} className="margin-bottom--sm">
              <Link to={permalink}>{title}</Link>
              {description && <p>{description}</p>}
            </li>
          ))}
        </ul>
      </main>
    </Layout>
  );
}

import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const features = [
  {
    title: 'Learn about WhyDRS',
    description: 'Explore the association, direct registration, and our work for individual investors.',
    to: '/docs/welcome',
  },
  {
    title: 'Browse the meetings',
    description: 'Find community meeting agendas, notes, and recordings when available.',
    to: '/meetings',
  },
  {
    title: 'Read community updates',
    description: 'Catch up on WhyDRS news and posts from contributors.',
    to: '/blog',
  },
];

export default function HomepageFeatures() {
  return (
    <section className={styles.features} aria-labelledby="explore-heading">
      <div className="container">
        <Heading as="h2" id="explore-heading" className="text--center">Explore WhyDRS</Heading>
        <div className="row">
          {features.map(({title, description, to}) => (
            <div key={to} className="col col--4 padding--md">
              <Heading as="h3"><Link to={to}>{title}</Link></Heading>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

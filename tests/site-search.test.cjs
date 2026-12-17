const assert = require('node:assert/strict');
const test = require('node:test');
const {createIndex, matchingEntries} = require('../src/search/index.cjs');

test('only selected content plugins contribute public page metadata', () => {
  const doc = (title, permalink, extra = {}) => ({title, permalink, ...extra});
  const plugin = (...docs) => ({loadedVersions: [{docs}]});
  const content = {
    'docusaurus-plugin-content-docs': {
      default: plugin(doc('Welcome', '/docs/welcome', {description: 'Learn about direct ownership'}),
        doc('Hidden', '/docs/hidden', {frontMatter: {unlisted: true}})),
      meetings: plugin(doc('Meetings', '/meetings/agenda')),
      unknown: plugin(doc('Private', '/private')),
    },
    'docusaurus-plugin-content-blog': {
      default: {blogPosts: [
        {metadata: doc('Blog', '/blog/2024')},
        {metadata: doc('Draft', '/blog/future', {draft: true})},
        {metadata: doc('External', '//example.org')},
        {metadata: doc('Escaped external', '/\\example.org')},
      ]},
    },
  };
  const index = createIndex(content);
  assert.deepEqual(index.map(entry => entry.title), ['Blog', 'Meetings', 'Welcome']);
  assert.deepEqual(matchingEntries(index, ' OWNERSHIP welcome  ').map(entry => entry.title), ['Welcome']);
  assert.deepEqual(matchingEntries(index, 'unknown ownership'), []);
  assert.deepEqual(matchingEntries(index, ''), []);
});

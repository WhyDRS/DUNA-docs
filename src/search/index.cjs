const allowedDocPlugins = ['default', 'meetings'];

function createIndex(content) {
  const list = [];
  const docsInstances = content['docusaurus-plugin-content-docs'] ?? {};
  for (const id of allowedDocPlugins) {
    const versions = docsInstances[id]?.loadedVersions ?? [];
    for (const version of versions) {
      for (const doc of version.docs ?? []) list.push(doc);
    }
  }
  const posts = content['docusaurus-plugin-content-blog']?.default?.blogPosts ?? [];
  for (const {metadata} of posts) list.push(metadata);

  const unique = new Map();
  for (const item of list) {
    if (!item || item.draft || item.unlisted || item.frontMatter?.draft || item.frontMatter?.unlisted) continue;
    const {title, permalink, description = ''} = item;
    if (typeof title !== 'string' || typeof permalink !== 'string' || !/^\/(?![\/\\])/.test(permalink)) continue;
    unique.set(permalink, {title, permalink, description: String(description)});
  }
  return [...unique.values()].sort((a, b) => a.title.localeCompare(b.title, 'en'));
}

function matchingEntries(entries, query) {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return entries.filter(({title, description}) => {
    const text = `${title} ${description}`.toLowerCase();
    return words.every(word => text.includes(word));
  });
}

module.exports = {createIndex, matchingEntries};

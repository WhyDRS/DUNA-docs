const {createIndex} = require('../src/search/index.cjs');

module.exports = function siteSearch() {
  return {
    name: 'whydrs-site-search',
    allContentLoaded({allContent, actions}) {
      actions.setGlobalData({entries: createIndex(allContent)});
    },
  };
};

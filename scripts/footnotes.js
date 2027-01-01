'use strict';

try {
  require.resolve('marked-footnote');
} catch (error) {
  if (error.code !== 'MODULE_NOT_FOUND') throw error;
  hexo.log.warn('Fuisun: footnotes disabled. Run "npm install marked-footnote" in the Hexo site root to enable them.');
  return;
}

const markedFootnote = require('marked-footnote');

hexo.extend.filter.register('marked:use', function (use) {
  const __ = this.theme.i18n.__(this.config.language);
  const description = __('post.notes');
  use(markedFootnote({
    description: description === 'post.notes' ? 'Notes' : description,
    headingClass: 'footnotes__title'
  }));
  return use;
});

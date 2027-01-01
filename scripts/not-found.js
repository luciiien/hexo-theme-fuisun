'use strict';

// Unknown dev-server URLs fall through hexo-server's router. Serve the themed 404 after it.
hexo.extend.filter.register('server_middleware', function (app) {
  const { route } = this;
  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') return next();
    const page = route.get('404.html');
    if (!page) return next();
    res.statusCode = 404;
    if (!res.getHeader('Content-Type')) {
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
    }
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    page.pipe(res).on('error', next);
  });
}, 20);

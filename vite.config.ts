import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, Plugin } from 'vite';

function perRouteSeoPlugin(): Plugin {
  return {
    name: 'material-yardage-per-route-seo',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.method !== 'GET' || !req.url) return next();

        const urlPath = req.url.split('?')[0];
        const accept = req.headers.accept || '';
        const isAssetOrApi =
          urlPath.startsWith('/@') ||
          urlPath.startsWith('/src/') ||
          urlPath.startsWith('/node_modules/') ||
          /\.[a-z0-9]+$/i.test(urlPath);

        if (isAssetOrApi || (!accept.includes('text/html') && !accept.includes('*/*'))) {
          return next();
        }

        try {
          const mod = await server.ssrLoadModule('/src/utils/prerenderRoute.ts');
          const rawHtml = fs.readFileSync(path.resolve('index.html'), 'utf8');
          const routeHtml = mod.injectPrerenderIntoHtml(rawHtml, urlPath);
          const transformed = await server.transformIndexHtml(req.url, routeHtml);
          res.statusCode = 200;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(transformed);
        } catch (err) {
          next(err);
        }
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.method !== 'GET' || !req.url) return next();
        const urlPath = req.url.split('?')[0].replace(/^\/+|\/+$/g, '');
        if (!urlPath || /\.[a-z0-9]+$/i.test(urlPath)) return next();

        const candidate = path.resolve('dist', urlPath, 'index.html');
        if (fs.existsSync(candidate)) {
          res.statusCode = 200;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          fs.createReadStream(candidate).pipe(res);
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), perRouteSeoPlugin()],
    resolve: {
      alias: {
        '@': path.resolve('.'),
      },
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

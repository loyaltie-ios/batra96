import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const trailingSlashPaths = ['/realty', '/edinstvo', '/marmax', '/schastiemoe'];

const realtyRedirectMiddleware = (req, res, next) => {
  for (const base of trailingSlashPaths) {
    if (req.url === base || req.url?.startsWith(`${base}?`)) {
      const query = req.url.slice(base.length);
      res.statusCode = 301;
      res.setHeader('Location', `${base}/${query}`);
      res.end();
      return;
    }
  }
  next();
};

const realtyRedirectPlugin = () => ({
  name: 'realty-trailing-slash-redirect',
  configureServer(server) {
    server.middlewares.use(realtyRedirectMiddleware);
  },
  configurePreviewServer(server) {
    server.middlewares.use(realtyRedirectMiddleware);
  },
});

export default defineConfig({
  esbuild: { jsx: 'automatic' },
  plugins: [realtyRedirectPlugin()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        realty: fileURLToPath(new URL('./realty/index.html', import.meta.url)),
        edinstvo: fileURLToPath(new URL('./edinstvo/index.html', import.meta.url)),
        marmax: fileURLToPath(new URL('./marmax/index.html', import.meta.url)),
        schastiemoe: fileURLToPath(new URL('./schastiemoe/index.html', import.meta.url)),
      },
    },
  },
  server: { host: '127.0.0.1' },
});

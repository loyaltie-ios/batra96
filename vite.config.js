import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const realtyRedirectMiddleware = (req, res, next) => {
  if (req.url === '/realty' || req.url?.startsWith('/realty?')) {
    const query = req.url.slice('/realty'.length);
    res.statusCode = 301;
    res.setHeader('Location', `/realty/${query}`);
    res.end();
    return;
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
      },
    },
  },
  server: { host: '127.0.0.1' },
});

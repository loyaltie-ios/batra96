import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const trailingSlashPaths = [
  '/realty',
  '/edinstvo',
  '/marmax',
  '/schastiemoe',
  '/sovremennik',
  '/stroyalians',
  '/k9group',
  '/megapolis',
  '/vneshstroi',
  '/kislorod',
];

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

const METRIKA_ID = 114773811;

const yandexMetrikaPlugin = () => ({
  name: 'yandex-metrika',
  transformIndexHtml(html) {
    if (html.includes(`ym(${METRIKA_ID}`)) return html;
    const headSnippet = `<!-- Yandex.Metrika counter -->
<script type="text/javascript">
    (function(m,e,t,r,i,k,a){
        m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
        k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
    })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=${METRIKA_ID}', 'ym');

    ym(${METRIKA_ID}, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
</script>
<!-- /Yandex.Metrika counter -->`;
    const bodySnippet = `<noscript><div><img src="https://mc.yandex.ru/watch/${METRIKA_ID}" style="position:absolute; left:-9999px;" alt="" /></div></noscript>`;
    return html
      .replace('</head>', `${headSnippet}</head>`)
      .replace('</body>', `${bodySnippet}</body>`);
  },
});

export default defineConfig({
  esbuild: { jsx: 'automatic' },
  plugins: [realtyRedirectPlugin(), yandexMetrikaPlugin()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        realty: fileURLToPath(new URL('./realty/index.html', import.meta.url)),
        edinstvo: fileURLToPath(new URL('./edinstvo/index.html', import.meta.url)),
        marmax: fileURLToPath(new URL('./marmax/index.html', import.meta.url)),
        schastiemoe: fileURLToPath(new URL('./schastiemoe/index.html', import.meta.url)),
        sovremennik: fileURLToPath(new URL('./sovremennik/index.html', import.meta.url)),
        stroyalians: fileURLToPath(new URL('./stroyalians/index.html', import.meta.url)),
        k9group: fileURLToPath(new URL('./k9group/index.html', import.meta.url)),
        megapolis: fileURLToPath(new URL('./megapolis/index.html', import.meta.url)),
        vneshstroi: fileURLToPath(new URL('./vneshstroi/index.html', import.meta.url)),
        kislorod: fileURLToPath(new URL('./kislorod/index.html', import.meta.url)),
      },
    },
  },
  server: { host: '127.0.0.1' },
});

import { renderers } from './renderers.mjs';
import { c as createExports, s as serverEntrypointModule } from './chunks/_@astrojs-ssr-adapter_5bPFQoZI.mjs';
import { manifest } from './manifest_D0lqwvVm.mjs';

const serverIslandMap = new Map();;

const _page0 = () => import('./pages/_image.astro.mjs');
const _page1 = () => import('./pages/_actions/_---path_.astro.mjs');
const _page2 = () => import('./pages/api/profile-update.astro.mjs');
const _page3 = () => import('./pages/dashboard/contact.astro.mjs');
const _page4 = () => import('./pages/dashboard/education.astro.mjs');
const _page5 = () => import('./pages/dashboard/experience.astro.mjs');
const _page6 = () => import('./pages/dashboard/profile.astro.mjs');
const _page7 = () => import('./pages/dashboard/projects.astro.mjs');
const _page8 = () => import('./pages/dashboard/skills.astro.mjs');
const _page9 = () => import('./pages/dashboard.astro.mjs');
const _page10 = () => import('./pages/en.astro.mjs');
const _page11 = () => import('./pages/login.astro.mjs');
const _page12 = () => import('./pages/logout.astro.mjs');
const _page13 = () => import('./pages/index.astro.mjs');
const pageMap = new Map([
    ["node_modules/astro/dist/assets/endpoint/node.js", _page0],
    ["node_modules/astro/dist/actions/runtime/route.js", _page1],
    ["src/pages/api/profile-update.ts", _page2],
    ["src/pages/dashboard/contact.astro", _page3],
    ["src/pages/dashboard/education.astro", _page4],
    ["src/pages/dashboard/experience.astro", _page5],
    ["src/pages/dashboard/profile.astro", _page6],
    ["src/pages/dashboard/projects.astro", _page7],
    ["src/pages/dashboard/skills.astro", _page8],
    ["src/pages/dashboard/index.astro", _page9],
    ["src/pages/en.astro", _page10],
    ["src/pages/login.astro", _page11],
    ["src/pages/logout.ts", _page12],
    ["src/pages/index.astro", _page13]
]);

const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    actions: () => import('./entrypoint.mjs'),
    middleware: () => import('./_astro-internal_middleware.mjs')
});
const _args = {
    "mode": "standalone",
    "client": "file:///C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot%20App/testing/websitecv/dist/client/",
    "server": "file:///C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot%20App/testing/websitecv/dist/server/",
    "host": false,
    "port": 4321,
    "assets": "_astro",
    "experimentalStaticHeaders": false
};
const _exports = createExports(_manifest, _args);
const handler = _exports['handler'];
const startServer = _exports['startServer'];
const options = _exports['options'];
const _start = 'start';
if (Object.prototype.hasOwnProperty.call(serverEntrypointModule, _start)) {
	serverEntrypointModule[_start](_manifest, _args);
}

export { handler, options, pageMap, startServer };

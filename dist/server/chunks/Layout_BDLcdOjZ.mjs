import { e as createComponent, r as renderTemplate, l as renderSlot, n as renderHead, g as addAttribute, h as createAstro } from './astro/server_dfrDNeDz.mjs';
import 'piccolore';
import 'clsx';
/* empty css                           */

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro();
const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Layout;
  const { title, lang = "id" } = Astro2.props;
  return renderTemplate(_a || (_a = __template(["<html", `> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width"><script>
			(() => {
				const stored = localStorage.getItem('theme');
				const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
				const isDark = stored === 'dark' || (!stored && prefersDark);
				document.documentElement.classList.toggle('theme-dark', isDark);
				document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
			})();
		<\/script><link rel="icon" type="image/svg+xml" href="/favicon.svg"><meta name="generator"`, "><title>", "</title>", '</head> <body class="min-h-screen antialiased"> ', " <script>\n			const syncThemeToggles = () => {\n				const isDark = document.documentElement.classList.contains('theme-dark');\n				document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';\n				document.querySelectorAll('[data-theme-toggle]').forEach((button) => {\n					button.setAttribute('aria-pressed', String(isDark));\n				});\n			};\n\n			syncThemeToggles();\n\n			document.addEventListener('click', (event) => {\n				const target = event.target;\n				if (!(target instanceof Element)) {\n					return;\n				}\n\n				const toggle = target.closest('[data-theme-toggle]');\n				if (!toggle) {\n					return;\n				}\n\n				const root = document.documentElement;\n				const isDark = root.classList.toggle('theme-dark');\n				localStorage.setItem('theme', isDark ? 'dark' : 'light');\n				syncThemeToggles();\n			});\n		<\/script> </body> </html>"])), addAttribute(lang, "lang"), addAttribute(Astro2.generator, "content"), title, renderHead(), renderSlot($$result, $$slots["default"]));
}, "C:/Users/Administrator/Videos/Final/WISUDA/Trying/Copilot App/testing/websitecv/src/layouts/Layout.astro", void 0);

export { $$Layout as $ };

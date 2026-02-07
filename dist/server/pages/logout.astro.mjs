export { renderers } from '../renderers.mjs';

const prerender = false;
const POST = ({ cookies, redirect }) => {
  cookies.delete("session", { path: "/" });
  cookies.delete("admin_user", { path: "/" });
  return redirect("/login", 303);
};
const GET = ({ redirect }) => {
  return redirect("/login", 302);
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  POST,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };

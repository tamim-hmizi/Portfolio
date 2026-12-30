import { createElement } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";

/** Page HTML, written into dist/index.html by scripts/prerender.mjs. */
export const render = (): string => renderToString(createElement(App));

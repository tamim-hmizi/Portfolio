import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Failed to find the root element");

// The published page already contains the HTML (scripts/prerender.mjs); the dev server starts empty.
if (rootElement.hasChildNodes()) hydrateRoot(rootElement, <App />);
else createRoot(rootElement).render(<App />);

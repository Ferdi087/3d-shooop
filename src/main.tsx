import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import config from "../shop.config";

// Google Übersetzer / Chrome-Übersetzung packen Text in <font>-Tags. Ohne diese
// Absicherung würde React dabei mit "removeChild"-Fehlern abstürzen.
if (typeof Node === "function" && Node.prototype) {
  const proto = Node.prototype as unknown as {
    removeChild: (child: Node) => Node;
    insertBefore: (node: Node, ref: Node | null) => Node;
  };
  const removeChild = proto.removeChild;
  proto.removeChild = function (this: Node, child: Node) {
    if (child.parentNode !== this) return child;
    return removeChild.call(this, child);
  };
  const insertBefore = proto.insertBefore;
  proto.insertBefore = function (this: Node, node: Node, ref: Node | null) {
    if (ref && ref.parentNode !== this) return node;
    return insertBefore.call(this, node, ref);
  };
}

document.documentElement.style.setProperty("--accent", config.theme.accent);
document.documentElement.lang = config.site.language;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

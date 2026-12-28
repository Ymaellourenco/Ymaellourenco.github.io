import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "@fontsource/bruno-ace/latin.css";
import "@fontsource/titan-one/latin.css";
import "@fontsource/gaegu/latin-400.css";
import "@fontsource/gaegu/latin-700.css";
import "@fontsource/geist-mono/latin-400.css";
import "@fontsource/geist-mono/latin-600.css";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

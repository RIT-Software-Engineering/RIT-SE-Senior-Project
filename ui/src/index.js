import React from "react";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { BrowserRouter } from "react-router-dom";
import "semantic-ui-css/semantic.min.css";
import { createRoot } from "react-dom/client";
import uiConfig from "./config/uiConfig.js";

const pageTitle = `${uiConfig.app.name} - ${uiConfig.app.orgName}`;
const container = document.getElementById("root");
const root = createRoot(container);
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
document.title = pageTitle;
document
  .querySelector('meta[name="description"]')
  ?.setAttribute("content", pageTitle);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(Logger.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

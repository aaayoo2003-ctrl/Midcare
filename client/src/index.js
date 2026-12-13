import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./Store/store";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";

// Create the root element of the application
const root = ReactDOM.createRoot(document.getElementById("root"));

// Render the application
root.render(
  <React.StrictMode>
    {/* Provide the Redux store to all components */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>,
);

// Measure application performance
reportWebVitals();

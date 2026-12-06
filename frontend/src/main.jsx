import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            minHeight: "100vh",
            backgroundColor: "#161719",
            color: "#f2ece1",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
            fontFamily: "Inter, system-ui, sans-serif",
          }}
        >
          <div
            style={{
              maxWidth: "460px",
              width: "100%",
              backgroundColor: "#1f2024",
              border: "1px solid #2f3137",
              borderRadius: "22px",
              padding: "24px",
            }}
          >
            <h1 style={{ fontSize: "20px", fontWeight: 600, margin: "0 0 8px" }}>
              Something went wrong rendering StudyBuddy
            </h1>
            <p style={{ fontSize: "13px", color: "#bdb4a4", margin: "0 0 16px", wordBreak: "break-word" }}>
              {this.state.error?.message || "Unexpected application error."}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                minHeight: "42px",
                padding: "0 18px",
                borderRadius: "999px",
                border: "none",
                backgroundColor: "#d6b88d",
                color: "#161719",
                fontWeight: 600,
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </React.StrictMode>
);

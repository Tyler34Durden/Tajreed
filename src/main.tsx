
  import { createRoot } from "react-dom/client";
  import App from "./app/App.tsx";
  import "./styles/index.css";
  import { CmsProvider } from "./imports/CmsContext.tsx";

  createRoot(document.getElementById("root")!).render(
    <CmsProvider>
      <App />
    </CmsProvider>
  );
  
import { projectId, publicAnonKey } from "../utils/supabase/info";

  import { createRoot } from "react-dom/client";
  import App from "./app/App.tsx";
  import "./styles/index.css";

  createRoot(document.getElementById("root")!).render(projectId && publicAnonKey ? <App /> : <main><h1>Match operations</h1><p>Connect a dedicated demo project in .env.local and restart Vite.</p></main>);
  
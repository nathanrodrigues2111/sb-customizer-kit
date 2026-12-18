// The real Facebook v5 notification (custom-facebook-feed-pro 7c63c53d5 customizer/Notification.tsx, Editor.css), held
// in flow and shown (in the editor it is fixed at the bottom left and slides in).
import { createRoot } from "react-dom/client";
import type { ReactNode } from "react";
import { Notification } from "./../.src/7c63c53d5/admin/src/customizer/Notification";
import "./../.src/7c63c53d5/admin/src/components/Editor.css";

const Cell = ({ state, children }: { state: string; children: ReactNode }) => (
  <div data-state={state}>{children}<span className="ref-label">{state}</span></div>
);
createRoot(document.getElementById("ref")!).render(<>
  <style>{`.sb-notification-ctn { position: relative !important; bottom: auto !important; left: auto !important; width: max-content; animation: none !important; }`}</style>
  <Cell state="default"><Notification notice={{ type: "success", text: "Feed saved" }} /></Cell>
  <Cell state="error"><Notification notice={{ type: "error", text: "Could not save the feed." }} /></Cell>
  <Cell state="copied"><Notification notice={{ type: "success", text: "Copied to clipboard" }} /></Cell>
</>);

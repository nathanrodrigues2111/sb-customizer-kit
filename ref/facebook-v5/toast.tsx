// The real Facebook v5 notification (custom-facebook-feed-pro 7c63c53d5 customizer/Notification.tsx, Editor.css), held
import { Cell, render } from "./_sidebar";
// in flow and shown (in the editor it is fixed at the bottom left and slides in).
import { Notification } from "./../.src/7c63c53d5/admin/src/customizer/Notification";

render(<>
  <style>{`.sb-notification-ctn { position: relative !important; bottom: auto !important; left: auto !important; width: max-content; animation: none !important; }`}</style>
  <Cell state="default" bare width={375}><Notification notice={{ type: "success", text: "Feed saved" }} /></Cell>
  <Cell state="error" bare width={375}><Notification notice={{ type: "error", text: "Could not save the feed." }} /></Cell>
  <Cell state="copied" bare width={375}><Notification notice={{ type: "success", text: "Copied to clipboard" }} /></Cell>
</>, 375);

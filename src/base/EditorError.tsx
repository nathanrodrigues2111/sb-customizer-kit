// Base editor load states (Threads FeedEditorPage): the error box with Back to feeds, and the loading spinner.
import { Button } from "react-aria-components";
import { Back, Spinner } from "./lucide";

export function EditorError({ message, onBack }: { message: string; onBack?: () => void }) {
  return (
    <div className="sb-editorerror">
      <div className="sb-editorerror__box" role="alert">{message}</div>
      <div className="sb-editorerror__actions"><Button className="sb-btn2 sb-btn2--secondary" onPress={onBack}><Back size={16} />Back to feeds</Button></div>
    </div>
  );
}

export const EditorLoading = () => <div className="sb-editorloading"><Spinner size={28} /></div>;

export interface WelcomePageProps {
  onNew: () => void;
  onOpen: () => void;
  onOpenRecent: () => void;
  opening?: boolean;
  error?: string | null;
}

export function WelcomePage({ onNew, onOpen, onOpenRecent, opening = false, error }: WelcomePageProps) {
  return (
    <main className="cs-welcome" aria-labelledby="welcome-title">
      <div className="cs-welcome__content">
        <p className="cs-welcome__brand">PrintMix</p>
        <h1 id="welcome-title">Create tests, worksheets and presentations</h1>
        <p className="cs-welcome__intro">
          One slide editor with ready-made teacher tools, editable content and PrintMix features.
        </p>
        <div className="cs-welcome__actions">
          <button type="button" className="cs-welcome__card" onClick={onNew} disabled={opening}>
            <strong>New presentation</strong>
            <span>Start a new test, worksheet or lesson</span>
          </button>
          <button type="button" className="cs-welcome__card" onClick={onOpen} disabled={opening}>
            <strong>Open presentation</strong>
            <span>Continue with a .pptx file</span>
          </button>
          <button type="button" className="cs-welcome__card" onClick={onOpenRecent} disabled={opening}>
            <strong>Recent files</strong>
            <span>Return to your recent work</span>
          </button>
        </div>
        <div className="cs-welcome__note">
          <strong>PrintMix Test Tools</strong>
          <span>Quick checkboxes, student labels, answer lines, numbered lists, points and randomized practice values.</span>
        </div>
        {opening && <p className="cs-welcome__feedback" role="status">Opening presentation…</p>}
        {error && <p className="cs-welcome__feedback cs-welcome__feedback--error" role="alert">{error}</p>}
      </div>
    </main>
  );
}

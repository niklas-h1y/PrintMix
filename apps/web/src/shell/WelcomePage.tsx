import { useState } from 'react';

export interface WelcomePageProps {
  onNew: () => void;
  onOpen: () => void;
  onOpenRecent: () => void;
  opening?: boolean;
  error?: string | null;
}

type WelcomeView = 'applications' | 'slides';

export function WelcomePage({ onNew, onOpen, onOpenRecent, opening = false, error }: WelcomePageProps) {
  const [view, setView] = useState<WelcomeView>('applications');

  return (
    <main className="cs-welcome" aria-labelledby="welcome-title">
      <div className="cs-welcome__content">
        <p className="cs-welcome__brand">PrintMix</p>
        {view === 'applications' ? (
          <>
            <h1 id="welcome-title">What would you like to create?</h1>
            <p className="cs-welcome__intro">Choose an application to get started. Your tools for the classroom, all in one place.</p>
            <div className="cs-welcome__apps">
              <button type="button" className="cs-welcome__app-card" disabled aria-describedby="writer-status">
                <span className="cs-welcome__app-icon cs-welcome__app-icon--writer" aria-hidden="true">W</span>
                <strong>PrintMix Writer</strong>
                <span>Create tests, worksheets, handouts, and documents.</span>
                <small id="writer-status">In development</small>
              </button>
              <button type="button" className="cs-welcome__app-card" disabled aria-describedby="sheets-status">
                <span className="cs-welcome__app-icon cs-welcome__app-icon--sheets" aria-hidden="true">▦</span>
                <strong>PrintMix Sheets</strong>
                <span>Manage grades, class lists, tables, and calculations.</span>
                <small id="sheets-status">In development</small>
              </button>
              <button type="button" className="cs-welcome__app-card cs-welcome__app-card--active" onClick={() => setView('slides')}>
                <span className="cs-welcome__app-icon cs-welcome__app-icon--slides" aria-hidden="true">▶</span>
                <strong>PrintMix Slides</strong>
                <span>Build lessons, classroom presentations, and visual quizzes.</span>
                <small>Open Slides <span aria-hidden="true">→</span></small>
              </button>
            </div>
            <p className="cs-welcome__note">Writer and Sheets are being integrated. Slides is ready to use.</p>
          </>
        ) : (
          <>
            <button type="button" className="cs-welcome__back" onClick={() => setView('applications')}>← All applications</button>
            <h1 id="welcome-title">PrintMix Slides</h1>
            <p className="cs-welcome__intro">Create or continue a presentation.</p>
            <div className="cs-welcome__actions">
              <button type="button" className="cs-welcome__card" onClick={onNew} disabled={opening}>
                <strong>New presentation</strong>
                <span>Start with a blank deck</span>
              </button>
              <button type="button" className="cs-welcome__card" onClick={onOpen} disabled={opening}>
                <strong>Open presentation</strong>
                <span>Choose a .pptx file</span>
              </button>
              <button type="button" className="cs-welcome__card" onClick={onOpenRecent} disabled={opening}>
                <strong>Recent presentations</strong>
                <span>Continue where you left off</span>
              </button>
            </div>
          </>
        )}
        {opening && <p className="cs-welcome__feedback" role="status">Opening presentation…</p>}
        {error && <p className="cs-welcome__feedback cs-welcome__feedback--error" role="alert">{error}</p>}
      </div>
    </main>
  );
}

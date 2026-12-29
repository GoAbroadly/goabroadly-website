/** A drawing of the real student app: the stage names are the ones students see. */
export function AppPreview() {
  const s: [string, string, string][] = [['done', 'Application sent', 'The university has your application.'], ['done', 'You have a conditional offer', 'Your counsellor will explain the conditions.'], ['now', 'Confirming your seat', 'Pay the deposit as your counsellor explains.'], ['', 'Finance documents', 'Upload your bank and sponsor papers.']];
  return (
    <figure className="app">
      <div className="app-in" aria-hidden="true">
        <p className="app-h">My application</p>
        <ol>{s.map(([k, t, d]) => <li key={t} data-k={k}><b>{t}</b><span>{d}</span></li>)}</ol>
        <p className="app-n">Reminder: finance documents due in 3 days</p>
      </div>
      <figcaption>The GoAbroadly student app: your stage, documents, interview practice and arrival guide. Example shown.</figcaption>
    </figure>
  );
}

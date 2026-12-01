/*
  Agentation: click any element on the page, write a note, copy the
  structured markdown into an AI agent (selector + text included).

  The site has no build step, so React 18 and Agentation are loaded from
  esm.sh at runtime. Nothing here touches the page markup.

  Review switch:
    - always on by default so every preview URL works
    - add ?annotate=off to any page to hide the toolbar
    - set ENABLED = false before the client-facing launch
*/
const ENABLED = true;

(() => {
  if (!ENABLED) return;
  if (new URLSearchParams(location.search).get('annotate') === 'off') return;
  if (window.__pmcAgentation) return;
  window.__pmcAgentation = true;

  const mount = document.createElement('div');
  mount.id = 'agentation-root';
  document.body.appendChild(mount);

  const REACT = '18.3.1';

  const load = Promise.all([
    import(`https://esm.sh/react@${REACT}`),
    import(`https://esm.sh/react-dom@${REACT}/client`),
    import(`https://esm.sh/agentation@3.1.2?deps=react@${REACT},react-dom@${REACT}`),
  ]);

  load
    .then(([React, ReactDOM, agentation]) => {
      const Agentation = agentation.Agentation || agentation.default;
      if (!Agentation) throw new Error('Agentation export missing');

      ReactDOM.createRoot(mount).render(
        React.createElement(Agentation, {
          appName: 'PlanMyCart website',
          copyFormat: 'markdown',
        })
      );
    })
    .catch((error) => {
      mount.remove();
      window.__pmcAgentation = false;
      console.warn('[agentation] could not load the review toolbar:', error);
    });
})();
